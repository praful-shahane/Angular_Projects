import { inject } from '@angular/core';
import { CanActivateChildFn } from '@angular/router';
import { AuthService } from '../../services/auth/auth-service';

export const roleGuard: CanActivateChildFn = (childRoute, state) => {

     const auth = inject(AuthService);

     //Earlier we used to get role like this. but now its not allowed.
     //  const requiredRole = childRoute.data.role 
     //Property 'role' comes from an index signature, so it must be accessed with ['role'].
      const requiredRole = childRoute.data['role'];  //this data object which we pass in app-route.ts file.
       console.log("Required Role in role guard is ::", requiredRole);
       
       if(auth.hasRole(requiredRole)){
        console.log("Role is authorized..");
        return true;
       }else{
        console.log("Role is not authorized..");
        auth.navigateByURL('/dashboard');//Redirect to Dashboard if role is unauthorized.
        return false;
       }
};
