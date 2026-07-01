import { Routes } from '@angular/router';
import { adminGuard } from '../core/guards/admin.guard';

export const adminRoutes: Routes = [
  {
    path: '',
    canActivate: [adminGuard],
    loadComponent: () => import('./admin').then((m) => m.Admin),
    children: [
      {
        path: '',
        loadComponent: () => import('./home/home').then((m) => m.AdminHome),
      },
      {
        path: 'monitoring',
        loadComponent: () => import('./monitoring/monitoring').then((m) => m.Monitoring),
      },
      {
        path: 'services',
        loadComponent: () => import('./services/services').then((m) => m.Services),
      },
      {
        path: 'users',
        loadComponent: () => import('./users/users').then((m) => m.Users),
      },
    ],
  },
];
