// ─── OAuth Provider Integration ───
// Uses client-side SDKs / redirect flows to obtain tokens from OAuth providers,
// then sends those tokens to the backend for verification and session creation.
//
// Google: Google Identity Services (GIS) One Tap / Popup
// GitHub: OAuth authorization code flow with popup redirect
// Apple: Sign in with Apple JS (ready for when Apple credentials are configured)

import { environment } from '../environments/environment';
import type { GoogleTokenRequest, GithubTokenRequest, AppleTokenRequest } from './types/auth.types';

// ─── Google GIS Type Declarations ───
interface GoogleIdConfiguration {
  client_id: string;
  callback: (response: { credential?: string }) => void;
  auto_select?: boolean;
  cancel_on_tap_outside?: boolean;
}

interface GooglePromptMomentNotification {
  isNotDisplayed: () => boolean;
  isSkippedMoment: () => boolean;
  getNotDisplayedReason: () => string;
  getSkippedReason: () => string;
}

interface GoogleAccountsId {
  initialize: (config: GoogleIdConfiguration) => void;
  prompt: (callback: (notification: GooglePromptMomentNotification) => void) => void;
}

interface GoogleAccountsNamespace {
  id: GoogleAccountsId;
}

interface GoogleNamespace {
  accounts: GoogleAccountsNamespace;
}

declare global {
  interface Window {
    google?: GoogleNamespace;
  }
}

type OAuthProvider = 'google' | 'github' | 'apple';

// ─── Google Identity Services ───
// Loads the GIS library and initializes a token client.
// On click, renders the Google account picker popup and returns the ID token.

let googleScriptLoaded = false;

const loadGoogleScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (googleScriptLoaded && window.google?.accounts?.id) {
      resolve();
      return;
    }

    const existingScript = document.getElementById('google-identity-script');
    if (existingScript) {
      // Script tag exists but may not be loaded yet
      existingScript.addEventListener('load', () => {
        googleScriptLoaded = true;
        resolve();
      });
      existingScript.addEventListener('error', () =>
        reject(new Error('Error al cargar el SDK de Google.')),
      );
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-identity-script';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      googleScriptLoaded = true;
      resolve();
    };
    script.onerror = () => reject(new Error('Error al cargar el SDK de Google.'));
    document.head.appendChild(script);
  });
};

const GOOGLE_CLIENT_ID = environment.publicGoogleClientId || '';

const googleSignIn = async (): Promise<GoogleTokenRequest> => {
  if (!GOOGLE_CLIENT_ID) {
    throw new Error(
      'Google Sign In no está configurado. Agregá NEXT_PUBLIC_GOOGLE_CLIENT_ID a tu .env.local',
    );
  }

  await loadGoogleScript();

  return new Promise<GoogleTokenRequest>((resolve, reject) => {
    const g = window.google;
    if (!g?.accounts?.id) {
      reject(new Error('El SDK de Google no se cargó correctamente.'));
      return;
    }

    g.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response: { credential?: string }) => {
        if (response.credential) {
          resolve({ idToken: response.credential });
        } else {
          reject(new Error('No se recibió el token de Google.'));
        }
      },
      auto_select: false,
      cancel_on_tap_outside: true,
    });

    // Open the One Tap / popup prompt
    g.accounts.id.prompt((notification: GooglePromptMomentNotification) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        reject(
          new Error(
            notification.getNotDisplayedReason() ||
              notification.getSkippedReason() ||
              'El inicio de sesión con Google fue cancelado.',
          ),
        );
      }
    });
  });
};

// ─── GitHub OAuth ───
// Opens a popup to GitHub's authorize URL.
// After the user authorizes, GitHub redirects to our callback page with a ?code= parameter.
// The callback page sends the code via postMessage, and we exchange it for an access token
// via the backend's GitHub endpoint (which handles the code-to-token exchange).

const GITHUB_CLIENT_ID = environment.publicGithubClientId || '';

const POPUP_WIDTH = 600;
const POPUP_HEIGHT = 700;
const OAUTH_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes
const POPUP_CHECK_INTERVAL_MS = 500;

interface OAuthCallbackMessage {
  provider: 'github' | 'apple';
  code?: string;
  state?: string;
  error?: string;
  idToken?: string;
  accessToken?: string;
}

const openOAuthRedirectPopup = (
  authorizeUrl: string,
  provider: OAuthProvider,
): Promise<OAuthCallbackMessage> => {
  return new Promise((resolve, reject) => {
    const left = window.screenX + (window.outerWidth - POPUP_WIDTH) / 2;
    const top = window.screenY + (window.outerHeight - POPUP_HEIGHT) / 2;
    const features = `width=${POPUP_WIDTH},height=${POPUP_HEIGHT},left=${left},top=${top}`;

    const popup = window.open(authorizeUrl, `oauth-${provider}`, features);

    if (!popup) {
      reject(
        new Error(
          'El bloqueador de popups impidió abrir la ventana de autenticación. Por favor permití los popups e intentá de nuevo.',
        ),
      );
      return;
    }

    let resolved = false;

    const cleanup = () => {
      window.removeEventListener('message', handleMessage);
      clearTimeout(timeout);
      clearInterval(closedCheck);
    };

    const handleMessage = (event: MessageEvent) => {
      const callbackOrigin = window.location.origin;
      if (event.origin !== callbackOrigin) return;

      try {
        const data = event.data as OAuthCallbackMessage;
        if (!data || !data.provider) return;
        if (resolved) return;
        resolved = true;
        cleanup();

        if (data.error) {
          reject(new Error(data.error));
          return;
        }

        resolve(data);
        popup.close();
      } catch {
        // Ignore non-JSON messages
      }
    };

    window.addEventListener('message', handleMessage);

    const timeout = setTimeout(() => {
      if (resolved) return;
      resolved = true;
      cleanup();
      popup.close();
      reject(new Error('La autenticación expiró. Intentá de nuevo.'));
    }, OAUTH_TIMEOUT_MS);

    const closedCheck = setInterval(() => {
      if (popup.closed) {
        if (!resolved) {
          resolved = true;
          cleanup();
          reject(new Error('La ventana de autenticación fue cerrada.'));
        }
      }
    }, POPUP_CHECK_INTERVAL_MS);
  });
};

const githubSignIn = (): Promise<GithubTokenRequest> => {
  if (!GITHUB_CLIENT_ID) {
    throw new Error(
      'GitHub Sign In no está configurado. Agregá NEXT_PUBLIC_GITHUB_CLIENT_ID a tu .env.local',
    );
  }

  const callbackUrl = `${window.location.origin}/auth/callback/github`;
  const state = crypto.randomUUID();
  const authorizeUrl =
    `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(callbackUrl)}` +
    `&scope=user:email&state=${state}`;

  return openOAuthRedirectPopup(authorizeUrl, 'github').then((msg) => {
    if (!msg.code) {
      throw new Error('No se recibió el código de autorización de GitHub.');
    }
    return { accessToken: msg.code };
  });
};

// ─── Apple Sign In ───
// Apple Sign In requires an Apple Developer account and server-side configuration.
// This stub will be activated when Apple credentials are configured.

const appleSignIn = (): Promise<AppleTokenRequest> => {
  // Apple Sign In requires:
  // 1. Apple Developer account with "Sign in with Apple" configured
  // 2. NEXT_PUBLIC_APPLE_CLIENT_ID env var
  // 3. Apple's JS SDK loaded from https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/auth/1/en_US/appleid.auth.js
  //
  // When ready, implement using the AppleID.auth.init() and AppleID.auth.signIn() APIs
  // For now, throw a clear error:
  throw new Error('Apple Sign In estará disponible próximamente.');
};

// ─── Public API ───

/**
 * Initiates an OAuth sign-in flow for the specified provider.
 *
 * - **Google**: Opens the Google Account Picker popup via GIS SDK and returns the ID token.
 * - **GitHub**: Opens a popup to GitHub's authorize URL, waits for the callback, and returns the auth code.
 * - **Apple**: Not yet implemented (throws an error).
 *
 * @param provider - The OAuth provider ('google', 'github', 'apple')
 * @returns The provider-specific token request to send to the backend
 */
export const authenticateWithProvider = async (
  provider: OAuthProvider,
): Promise<GoogleTokenRequest | GithubTokenRequest | AppleTokenRequest> => {
  switch (provider) {
    case 'google':
      return googleSignIn();
    case 'github':
      return githubSignIn();
    case 'apple':
      return appleSignIn();
    default:
      throw new Error(`Proveedor OAuth no soportado: ${provider}`);
  }
};
