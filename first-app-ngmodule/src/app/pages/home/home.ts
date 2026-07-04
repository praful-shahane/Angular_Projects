import { HttpClient } from '@angular/common/http';
import { Component, inject} from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

       private http= inject(HttpClient);

      ngOnInit(){
          this.fetchHttpData();
      }

      fetchHttpData(){
        //We cannot directly fetch the records bcz this get() method Observable object.
      //  const data=  this.http.get("https://jsonplaceholder.typicode.com/posts");
   this.http.get("https://jsonplaceholder.typicode.com/posts").subscribe({
      next:(postsData)=>{
             console.log(postsData);
             
      },error:(e)=>{
          console.log(e);
          
      }
   })

      }


}
