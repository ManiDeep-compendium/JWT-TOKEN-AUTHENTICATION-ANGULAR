import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../../services/login-service';

@Component({
  selector: 'app-login',
  standalone:true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.less',
})
export class Login implements OnInit{

  loginForm!:FormGroup;
  private fb = inject(FormBuilder);
  private loginService = inject(LoginService);
  
  @ViewChild('userProfile',{ read: ViewContainerRef, static: true }) userProfileContainer!: ViewContainerRef;

  ngOnInit(): void {
    this.initializeloginForm();
  }


  initializeloginForm() {
    this.loginForm = this.fb.group({
      email: ['john@mail.com',Validators.required],
      password:['changeme',Validators.required]
    })
  }

   onLoginFormSubmit() {
    console.log(this.loginForm.value);

    this.loginService.login(this.loginForm.value).subscribe({
       next:(data)=>{
        // console.log(data.access_token,"access_token");
        localStorage.setItem("authenticationToken",data.access_token);
        localStorage.setItem("refreshToken",data.refresh_token);
        this.loadUserProfileComponent();
      },
      error:(err) =>{
        console.error(err)
      },
      complete: () =>{
        console.info('login api subscription completed');
      }
    })
  }

  async loadUserProfileComponent() {
        const {Userprofile} = await import("../../UserProfile/userprofile/userprofile");
        this.userProfileContainer.createComponent(Userprofile)
    
  }


}
