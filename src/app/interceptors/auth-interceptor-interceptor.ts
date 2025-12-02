import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoginService } from '../services/login-service';
import { catchError, Observable, throwError } from 'rxjs';

export const authInterceptorInterceptor: HttpInterceptorFn = (req:HttpRequest<any>, next:HttpHandlerFn) => {

  const token = <string> localStorage.getItem('authenticationToken');
  const loginService = inject(LoginService)

  const newReq = loginService.addTokenHeader(req,token)
  
  return next(newReq).pipe(
    catchError(error =>{
      if(error.status === 401) {
        return loginService.handle401ErrorStatus(newReq,next)
      }
      return throwError(()=> error) as Observable<HttpEvent<unknown>>
    })
  )
};
