import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
// import { Home } from './home/home';
// import { About } from './about/about';

const routes: Routes = [
  // {path:'', redirectTo: '/home', pathMatch:'full'},
  // {path:'', component: Home},
  //  {path:'app/home', component: Home},
    // {path:'about/:id', component: About}
    // ,
    {
      path:'',
      loadChildren :()=> import("./pages/home/home-module").then( (p)=>p.HomeModule )
    },    {
      path:'about',
      loadChildren :()=> import("./pages/about/about-module").then( (p)=>p.AboutModule )
    },
      {
      path:'admin',
      loadChildren :()=> import("./pages/admin/admin-module").then( (p)=>p.AdminModule )
    },
      {
      path:'courses',
      loadChildren :()=> import("./pages/courses/courses-module").then( (p)=>p.CoursesModule )
    }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,
    {
       preloadingStrategy:PreloadAllModules
    } 
  )],
  exports: [RouterModule]
})
export class AppRoutingModule { }
