import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../../services/auth/auth-service';

export const authGuard: CanActivateFn = (route, state) => {

   /* Here we can not use constructor for injection because authGuard is an function.
  */
  const auth= inject(AuthService);

     if(auth.isAuthenticated()){
      console.log("Authenticated User..");
      return true;
     }else{
      console.log("Not Authenticated User..");
      //if not authenticate, we navigate to login page.
      auth.navigateByURL('/login');
      return false;
     }
};
