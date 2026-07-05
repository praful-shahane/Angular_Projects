import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-home-component',
  imports: [FormsModule],
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
})
export class HomeComponent {

  // userName:string='';
  userObject ={
    userName:'',
    email:''
  }

  onSubmitFormData(form:NgForm){
  //Checks form has valid data in input,
  //not a empty data in input.
  // if any or both input fields is empty, invalid is true.
      if(form.invalid){
           console.log("Invalid Form");
          return;
         }
    console.log("form data way 1is:: ", this.userObject);
      console.log("form data way 2  is:: ",  form);
    console.log("Form is submitted..");
    
  }

}
