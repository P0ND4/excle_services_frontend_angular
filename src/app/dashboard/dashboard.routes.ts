import { Routes } from '@angular/router';
import { authGuard } from '../core/guards/auth.guard';
import { banGuard } from '../core/guards/ban.guard';
import { emailVerifiedGuard } from '../core/guards/email-verified.guard';
import { adminDashboardRedirectGuard } from '../core/guards/admin-dashboard-redirect.guard';

export const dashboardRoutes: Routes = [
  {
    path: '',
    canActivate: [authGuard, banGuard, adminDashboardRedirectGuard],
    loadComponent: () => import('./dashboard').then((m) => m.Dashboard),
    children: [
      {
        path: '',
        loadComponent: () => import('./home/home').then((m) => m.DashboardHome),
      },
      {
        path: 'api-keys',
        canActivate: [emailVerifiedGuard],
        loadComponent: () => import('./api-keys/api-keys').then((m) => m.ApiKeys),
      },
      {
        path: 'billing',
        canActivate: [emailVerifiedGuard],
        loadComponent: () => import('./billing/billing').then((m) => m.Billing),
      },
      {
        path: 'history',
        loadComponent: () => import('./history/history').then((m) => m.History),
      },
      {
        path: 'profile',
        loadComponent: () => import('./profile/profile').then((m) => m.Profile),
      },
      {
        path: 'services',
        canActivate: [emailVerifiedGuard],
        loadComponent: () => import('./services/services').then((m) => m.Services),
      },
      {
        path: 'top-ups',
        canActivate: [emailVerifiedGuard],
        loadComponent: () => import('./top-ups/top-ups').then((m) => m.TopUps),
      },
    ],
  },
];
