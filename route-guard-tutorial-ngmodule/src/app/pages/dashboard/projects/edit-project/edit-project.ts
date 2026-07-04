import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-edit-project',
  standalone: false,
  templateUrl: './edit-project.html',
  styleUrl: './edit-project.scss',
})
export class EditProject {
  projectData='' //PlaceHolder for project Data.
  isSaved=false; //Track if changes have been saved.


  save(){
      this.isSaved=true;
      alert('Project Saved!');
  }

    //This method will be called by  the UnsavedChangesGuard to check for unsaved changes.
    canDeactivateCustom():boolean | Observable<boolean>{
      console.log("canDeactivateCustom called  inside Edit Project file ");
      
      if(!this.isSaved){
        return confirm('You have unsaved Changed. Do you Really want to leave ?');
      }
      return true
    }
}
