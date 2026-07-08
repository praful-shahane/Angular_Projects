import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { delay, of } from 'rxjs';

@Component({
  selector: 'app-reactiveexample2-component',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './reactiveexample2-component.html',
  styleUrl: './reactiveexample2-component.scss',
})
export class Reactiveexample2Component {

   registerForm= signal<FormGroup | null>(null);

   private formBuilder= inject(FormBuilder);

   constructor(){
           this.initForm();
   }

   initForm(){
    const registerFormData= this.formBuilder.group({

        //personal details
        personal: this.formBuilder.group({
          userName:["",
            [Validators.required,Validators.minLength(3),]  //Sync validator
            ,
          //Async Validator
           [
              this.userNameValidator.bind(this) //bind custom validator with username

           ]
        ],
          userEmail:["",[Validators.required,Validators.email]],
          password:["",[Validators.required,Validators.minLength(8)]]
        }),

        //Address details
        address:this.formBuilder.group({
          street:['',Validators.required],
          city:['',Validators.required],
          zipcode:['',[Validators.required,Validators.pattern('^[0-9]{6}$')]],
        }),

        //Dyanmic phone numbers.
        phoneNumbers: this.formBuilder.array([]),

        //terms & conditions
        terms:[false,Validators.requiredTrue]

    });

    this.registerForm.set(registerFormData);
   }


   get phoneNumbersList():FormArray{
    console.log("get Phone Number list",this.registerForm()?.get('phoneNumbers'));
    return this.registerForm()?.get('phoneNumbers') as FormArray;
   }

   addPhoneNumber(){
    console.log("Adding phone number ");
    console.log("Before Addding phone number list",this.phoneNumbersList);
      this.phoneNumbersList.push(
         this.formBuilder.group({
          number:['',[Validators.required,Validators.pattern('^[0-9]{10}$')]],
          type : ['home',[Validators.required]]
         })
      )
       console.log("After adding ",this.phoneNumbersList.controls);
   }

   removePhoneNumber(index:number){
    console.log("removing number", index);
    
       this.phoneNumbersList.removeAt(index);
   }


   /*
   AbstractControl
   ======================
   This is the base class for FormControl, FormGroup, and FormArray.
It provides some of the shared behavior that all controls and groups of controls have, like running validators, 
calculating status, and resetting state. 
It also defines the properties that are shared between all sub-classes, like value, valid, and dirty.
 It shouldn't be instantiated directly.
   */

   //custom async validator for userName
   userNameValidator(controlInput : AbstractControl){
    console.log("UserInput is ", controlInput);
    const forBiddenUserNames=['admin','user','test'];
    //if above name show error.

      //check forBiddenUserNames containinout data, if yes return {userNameTaken:true}.
    const checkUserName= forBiddenUserNames.includes(controlInput.value.toLowerCase()) ? {userNameTaken:true} : null;

    console.log("checkUserName is ",checkUserName);
    
    //return Observable data with some delay of 1 second.
    return of(checkUserName).pipe(
      delay(1000)//simulate server delay
    );

   }

   onSubmitData(){
    console.log("Submitting data");
  console.log(this.registerForm());
      if(this.registerForm()?.invalid){
        this.registerForm()?.markAllAsTouched();
        return;
      }
 console.log(this.registerForm()?.value);
  
    
    
   }

}
