import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {

  private http = inject(HttpClient)


  /* For correct rresoponse use {"email":"john@mail.com","password":"changeme"} */
  login(payLoad: any): Observable<any> {
    return this.http.post<any>('https://api.escuelajs.co/api/v1/auth/login', payLoad,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      });
  }


}
