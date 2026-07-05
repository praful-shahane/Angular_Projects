import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:"",
        redirectTo:"/home",
        pathMatch:"full"
    },{  //this is Component which loads lazyly
        path:"home",
        loadComponent: () => import('./pages/home/home-component/home-component')
        .then((c)=>c.HomeComponent)
    }
];
