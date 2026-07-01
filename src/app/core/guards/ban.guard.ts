import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, map, first } from 'rxjs';
import { AuthStateService } from '../../../lib/services/auth-state.service';

export const banGuard: CanActivateFn = () => {
  const auth = inject(AuthStateService);
  const router = inject(Router);

  return toObservable(auth.isLoading).pipe(
    filter((loading) => !loading),
    first(),
    map(() => (auth.isBanned() ? router.createUrlTree(['/blocked']) : true)),
  );
};
