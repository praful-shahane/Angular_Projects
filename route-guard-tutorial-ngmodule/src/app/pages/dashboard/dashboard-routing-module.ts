import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard';
import { roleGuard } from '../../guards/role/role-guard';

const routes: Routes = [
  { path: '',
     component: Dashboard,
      canActivateChild:[roleGuard],
      children:[
        {
          path:"reports",
          loadChildren:()=> import("./reports/reports-module").then((a) => a.ReportsModule),
          data:{role:'manager'}
        },
         {
          path:"projects",
          loadChildren:()=> import("./projects/projects-module").then((a) => a.ProjectsModule),
          data:{role:'manager'}
        }
      ]
 },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
