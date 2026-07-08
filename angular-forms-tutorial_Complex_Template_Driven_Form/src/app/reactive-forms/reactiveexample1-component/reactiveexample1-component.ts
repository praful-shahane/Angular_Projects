import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactiveexample1-component',
  imports: [ReactiveFormsModule,JsonPipe], //import ReactiveFormsModule, to use reactive forms.
  templateUrl: './reactiveexample1-component.html',
  styleUrl: './reactiveexample1-component.scss',
})
export class Reactiveexample1Component {


  registerForm!:FormGroup; //Using !, we can not initialize value to variable.

  private formBuilder= inject(FormBuilder); 

  constructor(){
       this.initFormViaFormGroup(); // if we use FormGroup approach to create fields.
      // this.initViaFormBuilder(); // if we use FormBuilder approach to create fields.
  }

  initFormViaFormGroup(){
    //Craete FormGroup explicitely.
    this.registerForm= new FormGroup({

      //Syantax:- FormControl(initialValue, array of Validators)

      //name field as intial value as empty string.
      // input field is required & having min length is 3, so we use Validators.
      userName: new FormControl("",[Validators.required,Validators.minLength(3),Validators.maxLength(50)]),

      //email field
        userEmail: new FormControl("",[Validators.required,Validators.email,
              Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]), //custom pattern for email
      //password field
      userPassword: new FormControl("",[Validators.required,Validators.minLength(8)]),
      //age  field
      userAge: new FormControl("",[Validators.required,Validators.min(18),Validators.max(65)]),
      //gender  field
      userGender: new FormControl("",Validators.required), //for only one validator, array sybtax is optional.
       //terms  field
      terms: new FormControl("false",Validators.requiredTrue), //requiredTrue means field value must be true.
    });

  }

  initViaFormBuilder(){
    console.log("Form Builder method gets called..");
    
    this.registerForm= this.formBuilder.group({
       //name field as intial value as empty string.
      // input field is required & having min length is 3, so we use Validators.
      userName: new FormControl("",[Validators.required,Validators.minLength(3),Validators.maxLength(50)]),

      //email field
        userEmail: new FormControl("",[Validators.required,Validators.email,
              Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]), //custom pattern for email
      //password field
      userPassword: new FormControl("",[Validators.required,Validators.minLength(8)]),
      //age  field
      userAge: new FormControl("",[Validators.required,Validators.min(18),Validators.max(65)]),
      //gender  field
      userGender: new FormControl("",Validators.required), //for only one validator, array sybtax is optional.
       //terms  field
      terms: new FormControl("false",Validators.requiredTrue), //requiredTrue means field value must be true.
    });

  }


  OnSubmitUserForm(){
      
       if(this.registerForm.invalid){
         //if registration form is invalid.
         //we mark all fields as touched.
        this.registerForm.markAllAsTouched();
        return;
       }
    console.log("Submiting form");
    console.log(this.registerForm);
    console.log(this.registerForm.value);
    
  }

  onResetFormData(){
    console.log("Resetting form..");
    this.registerForm.reset();

  }

}
