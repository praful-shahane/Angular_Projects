import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { AuthService } from '../../services/auth/auth-service';

export const adminsOnlyGuard: CanMatchFn = (route, segments) => {

  const auth = inject(AuthService);

     if(auth.hasRole('admin')){
        console.log("Role is admin ..");
        return true;
       }else{
        console.log("Role is not authorized..");
        auth.navigateByURL('/login');//Redirect to login if role is not admin.
        return false;
       }
};
