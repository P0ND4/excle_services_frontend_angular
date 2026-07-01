import {
  HttpInterceptorFn,
  HttpErrorResponse,
  HttpClient,
  HttpBackend,
  HttpContext,
  HttpContextToken,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { endpoints } from '../endpoints';
import { ApiError } from '../errors';

export const SKIP_AUTH_RETRY = new HttpContextToken<boolean>(() => false);

const TERMINAL_URLS = new Set([
  endpoints.auth.login,
  endpoints.auth.register,
  endpoints.auth.logout,
  endpoints.auth.refresh,
]);

let isRefreshing = false;
const pending: { resolve: () => void; reject: (e: unknown) => void }[] = [];
let _backendClient: HttpClient | null = null;

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!_backendClient) {
    _backendClient = new HttpClient(inject(HttpBackend));
  }

  const isSkipped = TERMINAL_URLS.has(req.url) || req.context.get(SKIP_AUTH_RETRY);
  const withCreds = req.clone({ withCredentials: true });

  return next(withCreds).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401 || isSkipped) {
        return throwError(() => mapError(error));
      }

      const retriedReq = req.clone({
        withCredentials: true,
        context: new HttpContext().set(SKIP_AUTH_RETRY, true),
      });

      if (isRefreshing) {
        return waitForRefresh().pipe(switchMap(() => next(retriedReq)));
      }

      isRefreshing = true;

      return _backendClient!
        .post<void>(endpoints.auth.refresh, undefined, { withCredentials: true })
        .pipe(
          switchMap(() => {
            isRefreshing = false;
            pending.forEach((p) => p.resolve());
            pending.length = 0;
            return next(retriedReq);
          }),
          catchError((refreshError) => {
            isRefreshing = false;
            pending.forEach((p) => p.reject(refreshError));
            pending.length = 0;
            localStorage.removeItem('user');
            window.dispatchEvent(new CustomEvent('auth:session-expired'));
            return throwError(() => refreshError);
          }),
        );
    }),
  );
};

function waitForRefresh(): Observable<void> {
  return new Observable<void>((subscriber) => {
    pending.push({
      resolve: () => {
        subscriber.next();
        subscriber.complete();
      },
      reject: (e) => subscriber.error(e),
    });
  });
}

function mapError(error: HttpErrorResponse): ApiError {
  const body = error.error as Record<string, unknown> | null;
  if (body && body['success'] === false && body['error']) {
    const e = body['error'] as { code?: string; message?: string; details?: unknown };
    return new ApiError(
      (e['code'] as string) ?? 'UNKNOWN',
      (e['message'] as string) ?? 'Error desconocido',
      e['details'] as string | undefined,
    );
  }
  if (error.status === 0) return new ApiError('NETWORK_ERROR', 'Sin conexión con el servidor.');
  return new ApiError('HTTP_ERROR', error.message || 'Error inesperado.');
}
