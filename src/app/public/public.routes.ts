import { Routes } from '@angular/router';
import { guestGuard } from '../core/guards/guest.guard';

export const publicRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./public').then((m) => m.Public),
    children: [
      {
        path: '',
        loadComponent: () => import('./home/home').then((m) => m.Home),
      },
      {
        path: 'about',
        loadComponent: () => import('./about/about').then((m) => m.About),
      },
      {
        path: 'blog',
        loadComponent: () => import('./blog/blog').then((m) => m.Blog),
      },
      {
        path: 'careers',
        loadComponent: () => import('./careers/careers').then((m) => m.Careers),
      },
      {
        path: 'changelog',
        loadComponent: () => import('./changelog/changelog').then((m) => m.Changelog),
      },
      {
        path: 'contact',
        loadComponent: () => import('./contact/contact').then((m) => m.Contact),
      },
      {
        path: 'cookies',
        loadComponent: () => import('./cookies/cookies').then((m) => m.Cookies),
      },
      {
        path: 'docs',
        loadComponent: () => import('./docs/docs').then((m) => m.Docs),
        children: [
          {
            path: '',
            loadComponent: () => import('./docs/docs-index/docs-index').then((m) => m.DocsIndex),
          },
          {
            path: 'authentication',
            loadComponent: () =>
              import('./docs/authentication/authentication').then((m) => m.Authentication),
          },
          {
            path: 'identity',
            loadComponent: () => import('./docs/identity/identity').then((m) => m.Identity),
          },
          {
            path: 'mailer',
            loadComponent: () => import('./docs/mailer/mailer').then((m) => m.Mailer),
          },
          {
            path: 'rate-limits',
            loadComponent: () => import('./docs/rate-limits/rate-limits').then((m) => m.RateLimits),
          },
        ],
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./forgot-password/forgot-password').then((m) => m.ForgotPasswordComponent),
      },
      {
        path: 'gdpr',
        loadComponent: () => import('./gdpr/gdpr').then((m) => m.Gdpr),
      },
      {
        path: 'login',
        canActivate: [guestGuard],
        loadComponent: () => import('./login/login').then((m) => m.LoginComponent),
      },
      {
        path: 'press',
        loadComponent: () => import('./press/press').then((m) => m.Press),
      },
      {
        path: 'pricing',
        loadComponent: () => import('./pricing/pricing').then((m) => m.Pricing),
      },
      {
        path: 'privacy',
        loadComponent: () => import('./privacy/privacy').then((m) => m.Privacy),
      },
      {
        path: 'register',
        canActivate: [guestGuard],
        loadComponent: () => import('./register/register').then((m) => m.RegisterComponent),
      },
      {
        path: 'reset-password',
        loadComponent: () =>
          import('./reset-password/reset-password').then((m) => m.ResetPasswordComponent),
      },
      {
        path: 'security',
        loadComponent: () => import('./security/security').then((m) => m.Security),
      },
      {
        path: 'coming-soon',
        loadComponent: () => import('./coming-soon/coming-soon').then((m) => m.ComingSoon),
      },
      {
        path: 'services/iam',
        loadComponent: () =>
          import('./services/service-landing/service-landing').then((m) => m.ServiceLanding),
        data: { slug: 'iam' },
      },
      {
        path: 'services/email',
        loadComponent: () =>
          import('./services/service-landing/service-landing').then((m) => m.ServiceLanding),
        data: { slug: 'email' },
      },
      {
        path: 'services/sms',
        loadComponent: () =>
          import('./services/service-landing/service-landing').then((m) => m.ServiceLanding),
        data: { slug: 'sms' },
      },
      {
        path: 'services/chatbot',
        loadComponent: () =>
          import('./services/service-landing/service-landing').then((m) => m.ServiceLanding),
        data: { slug: 'chatbot' },
      },
      {
        path: 'services/pigeon',
        loadComponent: () =>
          import('./services/service-landing/service-landing').then((m) => m.ServiceLanding),
        data: { slug: 'pigeon' },
      },
      {
        path: 'services/pentesting',
        loadComponent: () =>
          import('./services/service-landing/service-landing').then((m) => m.ServiceLanding),
        data: { slug: 'pentesting' },
      },
      {
        path: 'services',
        loadComponent: () => import('./services/services').then((m) => m.Services),
      },
      {
        path: 'terms',
        loadComponent: () => import('./terms/terms').then((m) => m.Terms),
      },
      {
        path: 'verify-email',
        loadComponent: () => import('./verify-email/verify-email').then((m) => m.VerifyEmailComponent),
      },
      {
        path: 'blocked',
        loadComponent: () => import('../shared/blocked/blocked').then((m) => m.Blocked),
      },
      {
        path: 'auth/callback/github',
        loadComponent: () =>
          import('./auth-callback/auth-callback').then((m) => m.AuthCallback),
      },
    ],
  },
];
