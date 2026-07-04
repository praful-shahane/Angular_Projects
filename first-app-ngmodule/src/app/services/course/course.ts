import { Injectable, signal, WritableSignal } from '@angular/core';
import { Strings } from '../../enum/strings.enum';
import { Course } from '../../interfaces/course.interface';
import { BehaviorSubject, Subject } from 'rxjs';
import { Courses } from '../../pages/courses/courses';

@Injectable({
  providedIn: 'root',
})
export class CourseService {

    // private sub=  new Subject();

  // //A variant of Subject that requires an initial value and emits its current value whenever it is subscribed to.
  // private courses$= new BehaviorSubject<Course[]>([]);

  //  //getter will work as property
  //  get courses(){
  //   //make our courses$ object as observable, so that whoever subsrcibe it our chnages will refflect there,
  //   //as soon as courses$ value changes.
  //     return this.courses$.asObservable();
  //  }


     //Using Signal 
     //Signal to hold courses array
      private courses:WritableSignal<Course[]>=  signal<Course[]>([]);

      constructor(){
         this.loadCourse();
      }

      //Getter to expose signal courses readonly
        get coursesSignal(){
         return this.courses.asReadonly();
        }



    // public  getCourses(): Course[]{ //it retrun course array
    //    const data = localStorage.getItem(Strings.STORAGE_KEY);
    //    console.log(data);
    //    if(data){
    //      const coursesData = JSON.parse(data);
        
    //      // next() update the courses$ value.
    //     //  this.courses$.next(coursesData);
    //     //  this.updateCourse(coursesData);
    //        this.courses.set(coursesData); //using signal
    //       return coursesData;
    //    }
    //    return [];
    //   }

      loadCourse(){
         const data = localStorage.getItem(Strings.STORAGE_KEY);
         if(data){
         const coursesData = JSON.parse(data);
           this.courses.set(coursesData); //using signal
      }
    }

       getCourses(): Course[]{
           return this.courses();
      }

      public addCourse(data:Course){
        //get values from courses$ object
        //  const courses= this.courses$.value; // courses is an array
         //data is object type, we need to spread our data object & add id into it.
        // const newCourses= [...courses, {...data, id: courses.length+1} ]
        // console.log(newCourses);
        // this.updateCourse(newCourses);

        /*
        //WAY=>1 OF Writing signal code
         
       const coursesOldList =this.courses();
       const newCourse= {...data, id:coursesOldList.length+1 };
       const updatedCoursesList= [...coursesOldList, newCourse]; //attache new course data with old courses array 

       //update()=> Update the value of the signal based on its current value, and notify any dependents.
       //update() takes callback function
        this.courses.update((courses_old_data)=>[...courses_old_data, newCourse] ); //attache new course data with old courses array 

         //Save it in Local storage.
         this.setItemToStoreInLocalStorage(updatedCoursesList);

         return updatedCoursesList;
        */

         //WAY 2 of writing signal code
          let updatedCourses:Course[]=[];
          this.courses.update((coursesOldList)=>{
               const newCourse= {...data, id:coursesOldList.length+1 };
               updatedCourses=[...coursesOldList, newCourse];
               this.setItemToStoreInLocalStorage(updatedCourses);
               return updatedCourses;
          })

  }

  deleteCourse(data:Course){
    //get values from courses$ object
        //  let  courses : Course[]= this.courses$.value; // courses is an array
      //deleting data from list of courses
    //  courses  =courses.filter(course_item => course_item.id !=data.id);
      //Update courses into BehaviouralSubject object.
    //  this.updateCourse(courses);

     const updatedCourses=this.courses().filter(c=> c.id !==data.id);
     //update() => to update existing value
     //set()=> to se
     this.courses.update((courseList)=>{
      const updatedCourses=courseList.filter(c=> c.id !==data.id); 
     //updating list of courses into localstorage.
       this.setItemToStoreInLocalStorage(updatedCourses);
       return updatedCourses;
     })

     //updating list of courses into localstorage.
      //  this.setItemToStoreInLocalStorage(updatedCourses);
  }

  //   updateCourse(data: Course[]){
  //  // next() update the courses$ value.
  //   this.courses$.next(data);
  //   }

   setItemToStoreInLocalStorage(data:Course[]){
    console.log(data);
   localStorage.setItem(Strings.STORAGE_KEY,JSON.stringify(data));
   }

}
