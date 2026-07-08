import { JsonPipe, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-example2-component',
  imports: [FormsModule,JsonPipe], //JsonPipe is Converts a value into its JSON-format representation. Useful for debugging.
  templateUrl: './example2-component.html',
  styleUrl: './example2-component.scss',
})
export class Example2Component {

   userData={
    userName:"",
    userEmail:"",
    userPassword:"",
    userAge:null,
    userGender:"",
    terms:false
   };


  OnSubmitUserForm(form:NgForm){
    if(form.invalid){
      alert("Invalid Form");
      form.control.markAllAsTouched();
      return;
    }
      console.log("Form Submitted: ",form.value);
  }

  onResetFormData(form:NgForm){
    console.log("Resetting form data.");
    form.reset();
    //form.reset() will reset all form data i.e.e userData object will be reset.

  }
}
