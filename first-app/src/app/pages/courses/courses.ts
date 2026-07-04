import { Component, computed, effect, EventEmitter, inject, input, Input, model, output, Output, SecurityContext, signal } from '@angular/core';
import { Strings } from '../../enum/strings.enum';
import { Course } from '../../interfaces/course.interface';
import { CourseService } from '../../services/course/course';
import { single, Subscription } from 'rxjs';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-courses',
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
})
export class Courses {

  // @Input() courses:any;
  // courseListData: Course[] = []; //Without Signal

  // courseListData = signal<Course[]>([]);  //Using Signal

  // courseSub!: Subscription;

  //courseNew in courses.ts file mustbe same name as courseNew in admin.html page
  //courseNew contain single course data.
  //  @Input() courseNew:any; //to get data from parentComponent(Admin) to child component(Courses) 
  //  @Input() isDelete=false;

  // @Input() isAdmin = false; // Input decorator.
// 
   //Way =>1 
  //  isAdmin =input(false); // Input signal

   //WAY=>2
  isAdmin =input<boolean>(false); // Input signal

  //Way=>1
  // isAdminNew = model<boolean>(false,
  //   {
  //     alias:"isActive"
  //   }
  // )

//  //Way=>2
//     isAdminNew3 = model.required<boolean>(
//     {
//       alias:"isActive"
//     }
//   )


  // isAdmin =input.required(); // Input signal intial value is optional
    

  //  //if i way to use  other name instead of isAdmin
  //   isAdmin = input(false,{
  //     // alias:'isAdm',
  //     transform:(value:boolean)=>{
  //          //Execute any code but return boolean value as same as retrun type.
  //        return value;
  //     }

  //   })


  /* As we are deleting course(Child Component),
    that chnages must be reflect on Admin page(Parent Component)
    so, we need to emit the event.
    we use @Output.
  */
 //Output decorator 
  // @Output() delCourse= new EventEmitter();

  // //Output signal 
  //    del = output<any>({
  //       alias:'delNew'
  //    });

  // private courseService = inject(CourseService);

  public courseService = inject(CourseService);

  // courseListData = computed(()=> this.courseService.coursesSignal());

  // private sanitizer= inject(DomSanitizer);

  // constructor(private courseService :CourseService){
  //        courseService.getCourses();
  // }

  // sanitizerURL(value:string){
  //   return this.sanitizer.sanitize(SecurityContext.URL, value) || null;
  // }

/*
  //Without signals
   a=1;
   b=2;
   c= this.a+this.b;

   //With Signals
   a1=signal(1);
   b1=signal(2);
   c1=computed(()=>this.a1() + this.b1()); //Create a computed Signal which derives a reactive value from an expression.
    //Computed signal are read only. i.e. we can read only value of c.
*/
            // constructor(){
            //   // use 'effect' automatically responds to changes in service's courses signal.
            //   effect(()=>{
            //     console.log("EEfect called...");
                
            //    const  courses= this.courseService.coursesSignal();
            //    if(courses!= this.courseListData()){
            //      this.courseListData.set(courses);
            //      console.log("updated courses are :: ", this.courseListData() );
            //    }
            //   })
            // }


  //fetch data from local storage
  ngOnInit() {
    console.log("Calling courses ngOnIt() ");
  //   this.understandSignalUsageWithExample();
    
  //   // this.courseListData = this.courseService.getCourses(); //Without Signal
  //    this.courseListData.set(this.courseService.getCourses()); //Using signal

  //   //subscribe to courses Behaviour subject object  in courseService file
  // this.courseSub= this.courseService.courses.subscribe(
  //     {
  //       next: (data) => {
  //         // this.courseListData = data;
  //         // console.log("Courses data :- ", this.courseListData);

  //           this.courseListData.set(data); //Using signal
  //         console.log("Courses data :- ", this.courseListData()); //using signal

  //       }, error: (e) => {
  //         console.log(e);

  //       }
  //     }
  //   )
  }

//   understandSignalUsageWithExample(){

//     //Without signal
//     console.log("Value of C before updating a value",this.c);
//     this.a=4;
//       console.log("Value of C after updating a value",this.c);

// //With Signal
//        console.log("Value of C1 before updating a1 value",this.c1());
//     this.a1.set(4);
//       console.log("Value of C1 after updating a1 value",this.c1());

    
//   }



  //  deleteCourse(){
  //   console.log("Delete course in course.ts");

  //     this.delCourse.emit(this.courseNew);
  //  }

  deleteOneCourse(course: Course) {
    //  this.delCourse.emit(course);
    console.log("Deleting course");
       this.courseService.deleteCourse(course);
  }

  // chnageisActive(course: Course){
  //    this.isAdminNew.update((oldValue)=>!oldValue);
  // }

  // ngOnDestroy(){
  //   console.log("Ng destroy method gets called...");
  //   if(this.courseSub){
  //     /*
  //     Disposes the resources held by the subscription. May, for instance,
  //      cancel an ongoing Observable execution or cancel any other type of work that started when the Subscription was created.
  //     */
  //     this.courseSub.unsubscribe();
  //   }
    
  // }





}
