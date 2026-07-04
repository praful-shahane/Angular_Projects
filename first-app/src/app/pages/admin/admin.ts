// import { NgIf } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Courses } from '../courses/courses';
// import { NgFor } from '@angular/common';
import { Strings } from '../../enum/strings.enum';
import { CourseService } from '../../services/course/course';
import { Course } from '../../interfaces/course.interface';
import { HoverColor } from '../../directives/hoverColor/hover-color';
import { NgClass, NgStyle, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [FormsModule,
    // NgIf,
    Courses,
    //  NgFor,
    HoverColor,
    NgClass,
    NgStyle,
    UpperCasePipe
    ],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {

//   //Without signals
// model:any ={};
// cover:any; //to show image preview
// cover_file:any; // to hold image file data.
// showError =false; //to show error, if image not uploaded & try to save it.

//with signals.
 model= signal<any>({});
cover=signal<string | null >(null);
cover_file=signal<any>(null);
showError= signal<boolean>(false);
isSaved= signal<boolean>(false);

// isActiveInAdmin= signal<boolean>(false);

// constructor(){
//   effect(()=>{
//     console.log("Effect in Admin is ", this.isActiveInAdmin());
    
//   })
// }

  // chnageisActive(){
  //    this.isActiveInAdmin.update((oldValue)=>!oldValue);
  // }

// courses:any[] =[]; //to store courses


  //  //fetch data from local storage
  //  ngOnInit(){
  //   this.getCourses();
  //  }

  //  getCourses(){
  //   const data = localStorage.getItem(Strings.STORAGE_KEY);
  //   console.log(data);
  //   if(data){
  //     this.courses= JSON.parse(data);
  //   }
  //  }

    private courseService= inject(CourseService);




  onFileSelected(event:any){
    console.log(event);
    
    //Select first file
    const file= event.target.files[0];

     if(file){
      this.cover_file=file;

      const reader = new FileReader();
      console.log(reader);
      
      reader.onload=()=>{
        const dataUrl= reader.result!.toString();
      //without  signal
        // this.cover=dataUrl;

   //with  signal
      this.cover.set(dataUrl);

        console.log("Image URL data ",this.cover);
             console.log("Image file is ",this.cover_file);
      };
      reader.readAsDataURL(file);
      // this.showError=false;
      this.showError.set(false);
     }
  }

  async onSubmit(form : NgForm){

    try{
      if(form.invalid || !this.cover){
        console.log("Form Invalid");
        //mark all field as touched to show error.
        form.control.markAllAsTouched(); 
        if(!this.cover){
          // this.showError=true; //withput signal
          this.showError.set(true); //with signal

        }
        return;
      }
      console.log("Form submitted");
      
      console.log(form.value); //{title: 'praf', description: 'hfhf', image: 'C:\\fakepath\\Screenshot 2026-04-15 124926.png'}
     await  this.saveCourse(form.value);
      this.isSaved.set(true);
      setTimeout(()=>{
             this.isSaved.set(false);
      },2000);
      this.resetForm(form);
    }catch(e){
        console.log(e);
        
    }

   
  }

  resetForm(form: NgForm){
   //reset our form.
      form.reset();

      //without  signal
      // this.cover=null;  
      // this.cover_file=null;

      //with signal
       this.cover.set(null);
       this.cover_file.set(null); 
  }

  saveCourse(formValue:any){
       console.log(formValue); ////{title: 'praf', description: 'hfhf', image: 'C:\\fakepath\\Screenshot 2026-04-15 124926.png'}
       /* image varibale of formValue hold fake path of image,
       but we need image data to shown on UI which is hold in cover variable.
       so, we make chnages to hold cover data into image variable.
       */

      const data:Course ={
        ...formValue,
        // image: this.cover,//without signal
              image: this.cover(),//with signal
        // id : this.courses.length+1 //we dont need id here.
      }
    this.courseService.addCourse(data);


      // console.log(data); //data is in an object form.
      //  //we will create enum store key data.

      //   //Making copy of array.
      //   /*courses is an array & data is an object
      //   we need to store multiple object data into array
      //   i.e. we need an array of object.
      //   so, first we spread courses data using spread opeartor & combine with data object.
      //   which give us array of object
      //   */
      //   this.courses= [...this.courses,data];

      //   //logic to store data into local storage

      //   //if we store formValue into local storage as value, we store only one object data. not multiple
      //   //but we need aray of object data to hold by our local storage.

      // //  localStorage.setItem(Strings.STORAGE_KEY,JSON.stringify(formValue));
      //   //  localStorage.setItem(Strings.STORAGE_KEY,JSON.stringify(this.courses));
      //  this.setItemToStoreInLocalStorage(this.courses);

      //    console.log(this.courses);
  }


  //  setItemToStoreInLocalStorage(data:any){
  //   console.log(data);
  //  localStorage.setItem(Strings.STORAGE_KEY,JSON.stringify(data));
  //  }

  //  deleteCourseFromAdmin(course:any){
  //   console.log("Deleting courses");
    
  //   //deleting data from list of courses
  //    this.courses   =this.courses.filter(course_item => course_item.id !=course.id);
  //    //updating list of courses into localstorage.
  //      this.setItemToStoreInLocalStorage(this.courses);

  // }




}
