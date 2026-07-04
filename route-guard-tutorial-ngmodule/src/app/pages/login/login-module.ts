import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoginRoutingModule } from './login-routing-module';
import { Login } from './login';
import { FormsModule } from '@angular/forms';
import { RouterLink, Routes } from '@angular/router';

const routes:Routes=[{path:'',component:Login}]

@NgModule({
  declarations: [Login],
  imports: [CommonModule, LoginRoutingModule, FormsModule,RouterLink],
})
export class LoginModule {}
