import { inject, Injectable } from '@angular/core';
import { UserInterface } from '../interfaces/user-interface';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  
private users:UserInterface[]=[
  {id:1, email:"admin@example.com",password:'admin123', role:"admin"},
  {id:2, email:"manager@example.com",password:'manager123', role:"manager"},
  {id:3, email:"user@example.com",password:'user123', role:"user"},
];

//to Hold currentUser data.
private currentUser:UserInterface|null =null;

//for Routing from one component to another
private router= inject(Router);

constructor(){}

login(email:string, password:string):boolean{
   const user= this.users.find((u)=>u.email === email && u.password===password);
   if(user){
    this.currentUser=user;
    localStorage.setItem('currentUser',JSON.stringify(user));
    return true;
   }
   return false;
}

logOut():void{
  this.currentUser=null;
  //remove currentUser from localStorage
  localStorage.removeItem('currentUser');
  //then navigate to Login component page.
  this.navigateByURL('/login');
}

getCurrentUser():UserInterface | null{

    if(!this.currentUser){
     const userData= localStorage.getItem('currentUser');
       if(userData){
      this.currentUser=JSON.parse(userData) as  UserInterface; //convert stringfy data to Object
       }
    }
   return this.currentUser;
}

isAuthenticated():boolean{
  return !!this.getCurrentUser(); //if data present return true otherwise false.
}

hasRole(role:'manager'| 'admin' | 'user') :boolean{
  console.log("Current user role is :: ",this.getCurrentUser()?.role);
  console.log("Role is :: ",role);
  return this.getCurrentUser()?.role===role; 
}


navigateByURL(url:string):void{
  this.router.navigateByUrl(url, {replaceUrl:true});
  // {replaceUrl:true}  When true, navigates while replacing the current state in history.
}

}
