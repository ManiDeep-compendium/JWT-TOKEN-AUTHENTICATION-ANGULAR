import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginService } from './services/login-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.less'
})
export class App {
  protected readonly title = signal('Authentication-Practice');

  private loginService:LoginService = inject(LoginService);

  constructor() {
   this.loginService.tokenExpired$.subscribe((data)=>{
    if(data){
      this.getRefreshToken()
    }
   })
  }


  getRefreshToken() {
    this.loginService.getFreshToken().subscribe({
      next:(data)=>{
         localStorage.setItem("authenticationToken",data.access_token);
        localStorage.setItem("refreshToken",data.refresh_token);
      },
      error:(err)=>{
        console.error(err)
      },
      complete:()=>{
        console.info("refresh token service implemented")
      }
    })
  }
}
