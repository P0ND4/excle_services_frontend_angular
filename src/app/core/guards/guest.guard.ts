import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map, first } from 'rxjs';
import { AuthStateService } from '../../../lib/services/auth-state.service';

/** Redirects authenticated users away from login/register (matches Next.js proxy.ts). */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthStateService);
  const router = inject(Router);

  return toObservable(auth.isLoading).pipe(
    filter((loading) => !loading),
    first(),
    map(() => {
      if (!auth.isAuthenticated()) return true;
      const user = auth.user();
      const target = user?.isAdmin && user.emailVerified ? '/admin' : '/dashboard';
      return router.createUrlTree([target]);
    }),
  );
};
