import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EditProject } from './edit-project';
import { unsavedChangesGuard } from '../../../../guards/unsaved-changes/unsaved-changes-guard';

const routes: Routes = [
  { 
    path: '',
     component: EditProject,
    canDeactivate:[unsavedChangesGuard] }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditProjectRoutingModule {}
