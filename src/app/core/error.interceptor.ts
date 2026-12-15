import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const message =
        err.status === 0
          ? 'Network error. Check your connection.'
          : err.status === 404
            ? 'Resource not found.'
            : (err.error?.message ?? 'Something went wrong.');
      return throwError(() => new Error(message));
    }),
  );
