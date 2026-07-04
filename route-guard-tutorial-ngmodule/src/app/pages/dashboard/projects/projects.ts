import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  
        projects=[
          {id:1, name:"Project Alpha"},
          {id:2, name:"Project Beta"},
          {id:3, name:"Project Gama"},
        ];

        constructor(){
          console.log("Projects Component loaded...");
          
        }
}
