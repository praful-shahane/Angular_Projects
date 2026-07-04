import { Component, inject } from '@angular/core';
import { RouterLink, RouterModule } from "@angular/router";
import { Courses } from '../courses/courses';
import { Strings } from '../../enum/strings.enum';
import { About } from '../about/about';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';


@Component({
  selector: 'app-home',
  imports: [Courses, About],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

   //Hold courseData 
  //  courseData:any[] =[]; 


      // //fetch data from local storage
      // ngOnInit(){
      //  this.getCourses();
      // }
   
      // getCourses(){
      //  const data = localStorage.getItem(Strings.STORAGE_KEY);
      //  console.log(data);
      //  if(data){
      //    this.courseData= JSON.parse(data);
      //  }
      // }


     private http= inject(HttpClient);

      ngOnInit(){
          this.fetchHttpData();
      }

    async   fetchHttpData(){

        //We cannot directly fetch the records bcz this get() method Observable object.
      //  const data=  this.http.get("https://jsonplaceholder.typicode.com/posts");
       
  //  this.http.get("https://jsonplaceholder.typicode.com/posts").subscribe({
  //     next:(postsData)=>{
  //            console.log(postsData);
             
  //     },error:(e)=>{  
  //         console.log(e);
          
  //     }
  //  })

  //Using Promise


    try {
      
 //    lastValueFrom take an Observable object & convert into Promise
   const data= await lastValueFrom(
        this.http.get<any>("https://jsonplaceholder.typicode.com/posts"));

      console.log("data are ",data);
      
    } catch (error) {
       console.log(error);
       
    }
     
      

}

}