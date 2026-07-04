import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth/auth-guard';
import { adminsOnlyGuard } from './guards/admins-only/admins-only-guard';

const routes: Routes = [
  { 
    path:"",
    redirectTo:'/dashboard',
    pathMatch:'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login-module').then((m) => m.LoginModule),
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard-module').then((m) => m.DashboardModule),
    canActivate:[authGuard]
  },
  {
    path: 'reports',
    loadChildren: () =>
      import('./pages/dashboard/reports/reports-module').then((m) => m.ReportsModule),
  },
  {
    path: 'projects',
    loadChildren: () =>
      import('./pages/dashboard/projects/projects-module').then((m) => m.ProjectsModule),
  },
  {
    path: 'edit-project',
    loadChildren: () =>
      import('./pages/dashboard/projects/edit-project/edit-project-module').then(
        (m) => m.EditProjectModule,
      ),
  },
  {
    path: 'settings',
    loadChildren: () => import('./pages/settings/settings-module').then((m) => m.SettingsModule),
    canMatch:[adminsOnlyGuard]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
