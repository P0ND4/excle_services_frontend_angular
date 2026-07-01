import { Routes } from '@angular/router';

export const docsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./docs').then((m) => m.Docs),
  },
  {
    path: 'authentication',
    loadComponent: () => import('./authentication/authentication').then((m) => m.Authentication),
  },
  {
    path: 'identity',
    loadComponent: () => import('./identity/identity').then((m) => m.Identity),
  },
  {
    path: 'mailer',
    loadComponent: () => import('./mailer/mailer').then((m) => m.Mailer),
  },
  {
    path: 'rate-limits',
    loadComponent: () => import('./rate-limits/rate-limits').then((m) => m.RateLimits),
  },
];
