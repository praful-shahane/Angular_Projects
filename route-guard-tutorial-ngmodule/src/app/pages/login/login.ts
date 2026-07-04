import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  
  userEmail:string='';
  userPassword:string="";
  errorMessage:string="";

  private auth=inject(AuthService);

  onSubmitMethod():void{
    // on submit of form this function gets called, onSubmitMethod.
    const isUserExist= this.auth.login(this.userEmail, this.userPassword);

    if(isUserExist){
      //if user login sucess, remove that errorMessage if shows previously
      this.errorMessage='';
      //Navigate to DashBoard.
      //Here we use Router to go to Dashboard.
        this.auth.navigateByURL('/dashboard');

    }else{
      this.errorMessage ='Invalid email or password. Please try again.'
    }
    
  }
}
