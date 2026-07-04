import { Routes } from '@angular/router';
// import { Home } from './home/home';
// import { About } from './components/about/about';

export const routes: Routes = [
     // {path:'', redirectTo: '/home', pathMatch:'full'},
//   {path:'', component: Home},
//    {path:'app/home', component: Home},
//    {path:'about/:id', component: About}
{
    path:"",
    loadComponent:()=> import("./pages/home/home").then((c)=>c.Home )
},
{
    path:"about",
    loadComponent:()=> import("./pages/about/about").then((c)=>c.About )
},
{
    path:"admin",
    loadComponent:()=> import("./pages/admin/admin").then((c)=>c.Admin )
},
{
    path:"courses",
    loadComponent:()=> import("./pages/courses/courses").then((c)=>c.Courses )
}
];
