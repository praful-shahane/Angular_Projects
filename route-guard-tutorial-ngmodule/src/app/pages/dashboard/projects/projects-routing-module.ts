import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Projects } from './projects';

const routes: Routes = [
  { path: '', component: Projects },
  {
   path:':id/edit',
   loadChildren:()=> import('./edit-project/edit-project-module').then((r)=>r.EditProjectModule)
 }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjectsRoutingModule {}
