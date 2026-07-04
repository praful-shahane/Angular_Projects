export interface UserInterface {
    
   id:number;
   email:string;
   password:string;
   role:"manager" | "admin" | "user"
}
