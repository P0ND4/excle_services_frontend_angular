import { Injectable, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { isAuthenticatedFromCookie, clearAuthStatusCookie } from '../utils/cookies';
import type {
  UserData,
  RegisterRequest,
  RegisterResponse,
  UpdateProfileRequest,
  AuthResponse,
} from '../types/auth.types';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly user = signal<UserData | null>(null);
  readonly isLoading = signal(true);
  readonly isAuthenticated = computed(() => this.user() !== null);
  // accountStatusId 3 = Baneado (backend catalog)
  readonly isBanned = computed(() => this.user()?.accountStatusId === 3);

  constructor() {
    window.addEventListener('auth:session-expired', () => {
      this.clearSession();
      this.router.navigate(['/login']);
    });

    this.validateSession();
  }

  private clearSession(): void {
    clearAuthStatusCookie();
    localStorage.removeItem('user');
    this.user.set(null);
    this.isLoading.set(false);
  }

  private async validateSession(): Promise<void> {
    if (!isAuthenticatedFromCookie()) {
      this.isLoading.set(false);
      return;
    }

    try {
      const userData = await this.authService.me();
      localStorage.setItem('user', JSON.stringify(userData));
      this.user.set(userData);
    } catch {
      this.clearSession();
    } finally {
      this.isLoading.set(false);
    }
  }

  private handleAuthResponse(response: AuthResponse): void {
    localStorage.setItem('user', JSON.stringify(response.user));
    this.user.set(response.user);
  }

  async login(email: string, password: string): Promise<UserData> {
    this.isLoading.set(true);
    try {
      const response = await this.authService.login({ email, password });
      this.handleAuthResponse(response);
      return response.user;
    } finally {
      this.isLoading.set(false);
    }
  }

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    this.isLoading.set(true);
    try {
      return await this.authService.register(data);
    } finally {
      this.isLoading.set(false);
    }
  }

  async logout(): Promise<void> {
    this.isLoading.set(true);
    try {
      await this.authService.logout();
    } catch {
      // ignore — clear state regardless
    }
    this.clearSession();
  }

  async googleAuth(idToken: string): Promise<UserData> {
    this.isLoading.set(true);
    try {
      const response = await this.authService.google({ idToken });
      this.handleAuthResponse(response);
      return response.user;
    } finally {
      this.isLoading.set(false);
    }
  }

  async githubAuth(accessToken: string): Promise<UserData> {
    this.isLoading.set(true);
    try {
      const response = await this.authService.github({ accessToken });
      this.handleAuthResponse(response);
      return response.user;
    } finally {
      this.isLoading.set(false);
    }
  }

  async appleAuth(idToken: string, authorizationCode?: string): Promise<void> {
    this.isLoading.set(true);
    try {
      const response = await this.authService.apple({ idToken, authorizationCode });
      this.handleAuthResponse(response);
    } finally {
      this.isLoading.set(false);
    }
  }

  async updateProfile(data: UpdateProfileRequest): Promise<void> {
    const updatedUser = await this.authService.updateProfile(data);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    this.user.set(updatedUser);
  }

  async refreshUser(): Promise<void> {
    try {
      const userData = await this.authService.me();
      localStorage.setItem('user', JSON.stringify(userData));
      this.user.set(userData);
    } catch {
      // silent — keep current user state
    }
  }

  setUser(updatedUser: UserData): void {
    localStorage.setItem('user', JSON.stringify(updatedUser));
    this.user.set(updatedUser);
  }
}
