import { Routes } from '@angular/router';
import { authGuard } from './guards/auth/auth-guard';
import { roleGuard } from './guards/role/role-guard';
import { unsavedChangesGuard } from './guards/unsaved-changes/unsaved-changes-guard';
import { adminsOnlyGuard } from './guards/admins-only/admins-only-guard';

export const routes: Routes = [
  {
    //Default path,now we set to reports.
    path: '',
    redirectTo: '/dashboard/reports',
    pathMatch: 'full',
  },
  {
    //route for Login Component.
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((c) => c.Login),
  },
  {
    //route for DashBoard Component.
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard-component/dashboard-component').then((d) => d.DashboardComponent),
    canActivate:[authGuard],
    canActivateChild:[roleGuard],
    children: [
      //I have commented default path, bcz i not commented, i face infinite loop issue.
      // {
      //   //Default route for children,
      //   path: '',
      //   redirectTo: '/dashboard/reports',
      //   pathMatch: 'full',
      // },
      {
        //Childrent route of  DashBoard Component is Report Component
        path: 'reports',
        data: { role: 'manager' }, //we can pass any data withing data:'any Value'
        //string, object or anything
        loadComponent: () =>
          import('./pages/dashboard/reports-component/reports-component').then(
            (d) => d.ReportsComponent,
          ),
      },
      {
        //Childrent route of  DashBoard Component is Projects Component
        path: 'projects',
        data: { role: 'manager' }, //we can pass any data withing data:'any Value'
        //string, object or anything
        loadComponent: () =>
          import('./pages/dashboard/projects-component/projects-component').then(
            (d) => d.ProjectsComponent,
          ),
        children: [
          //I have commented because i am getting duplicate data
          // {
          //     path:'',
          //     loadComponent: ()=> import('./pages/dashboard/projects-component/projects-component')
          //     .then((d)=> d.ProjectsComponent),

          // }, 
          //   {     //Nested Structure
          //   path: 'project/:id/edit',
          //   loadComponent: () =>
          //     import('./pages/dashboard/projects-component/edit-project/edit-project').then(
          //       (d) => d.EditProject,
          //     ),
          // }
        ],
      },
        {
            path: 'project/:id/edit',
            data: { role: 'manager' },
            loadComponent: () =>
              import('./pages/dashboard/projects-component/edit-project/edit-project').then(
                (d) => d.EditProject,
              ),
              canDeactivate: [unsavedChangesGuard],
          }
    ],
  },
  {
    //route for Settings Component.
    path: 'settings',
    loadComponent: () =>
      import('./pages/settings-conponent/settings-conponent').then((c) => c.SettingsConponent),
    canMatch:[adminsOnlyGuard]
  },
  {
    //if any route not match, it pass always at last.
    path: '**', // ** represents any
    redirectTo: '/login',
  },
];
