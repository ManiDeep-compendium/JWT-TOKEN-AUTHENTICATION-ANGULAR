import { Component, inject } from '@angular/core';
import { UserProfile } from '../../../services/user-profile';
import { CommonModule, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-userprofile',
  imports: [CommonModule,JsonPipe],
  templateUrl: './userprofile.html',
  styleUrl: './userprofile.less',

})
export class Userprofile {

  private userProfileService = inject(UserProfile);
  userData!: Object;

  constructor() {
    this.getUserProfile();
  }

  getUserProfile() {
    this.userProfileService.getUserProfile().subscribe({
      next:(data)=>{
        console.log(data);
        this.userData = data;
      },
      error:(err)=>{
        console.error(err);
      },
      complete:()=>{
        console.info('userProfile api subscription completed');
      }
    })
  }

}
