import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingServices } from './loading.service';

export const loadingInterceptor: HttpInterceptorFn(req, next)=>{
    const loader = inject(LoadingServices);
    loader.show();
    return next(req).pipe(finalize((()=> loader.hide())))
};
