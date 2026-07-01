import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map, first } from 'rxjs';
import { AuthStateService } from '../../../lib/services/auth-state.service';

/** Redirects admin users from /dashboard to /admin (matches Next.js proxy.ts). */
export const adminDashboardRedirectGuard: CanActivateFn = () => {
  const auth = inject(AuthStateService);
  const router = inject(Router);

  return toObservable(auth.isLoading).pipe(
    filter((loading) => !loading),
    first(),
    map(() => {
      const user = auth.user();
      if (user?.isAdmin && user.emailVerified) {
        return router.createUrlTree(['/admin']);
      }
      return true;
    }),
  );
};
