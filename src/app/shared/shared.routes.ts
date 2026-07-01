import { Routes } from '@angular/router';

export const sharedRoutes: Routes = [
  {
    path: 'blocked',
    loadComponent: () => import('./blocked/blocked').then((m) => m.Blocked),
  },
];
