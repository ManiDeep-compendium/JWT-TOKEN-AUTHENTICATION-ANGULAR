import { HttpClient, HttpEvent, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, filter, Observable, Subject, switchMap, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {

  private http = inject(HttpClient);

  tokenExpired$:Subject<boolean> = new Subject<boolean>();

  private refreshTokenSubject: BehaviorSubject <string | null> = new BehaviorSubject<string | null>(null);

  isRefreshing: boolean =false;


  /* For correct rresoponse use {"email":"john@mail.com","password":"changeme"} */
  login(payLoad: any): Observable<any> {
    return this.http.post<any>('https://api.escuelajs.co/api/v1/auth/login', payLoad,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      });
  }

  getFreshToken():Observable<any> {
    const refreshToken = localStorage.getItem("refreshToken") 
    return this.http.post<any>('https://api.escuelajs.co/api/v1/auth/refresh-token',{
      refreshToken:refreshToken
    },{
      headers: {
        'Content-Type': 'application/json'
      },
    })
  }

 public addTokenHeader(request: HttpRequest<any>, token: string): HttpRequest<any> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

 public handle401ErrorStatus(req:HttpRequest<HttpEvent<unknown>>,next:HttpHandlerFn): Observable<HttpEvent<unknown>> {
  if(!this.isRefreshing) {
    this.isRefreshing = true;
    this.refreshTokenSubject.next(null);
   return this.getFreshToken().pipe(
      switchMap((tokens: any)=>{
        this.isRefreshing = false;
        this.refreshTokenSubject.next(tokens.access_token);
        localStorage.setItem("authenticationToken",tokens.access_token);
        localStorage.setItem("refreshToken",tokens.refresh_token);
        return next(this.addTokenHeader(req,tokens.access_token))
      })
    )
  } else {
    return this.refreshTokenSubject.pipe(
      filter(token =>token!=null),
      take(1),
      switchMap((token) => next(this.addTokenHeader(req,token)))
    )
  }
 }


}
