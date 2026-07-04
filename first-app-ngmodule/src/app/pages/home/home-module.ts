import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing-module';
import { Home } from './home';
import { AboutModule } from '../about/about-module';
import { Courses } from '../courses/courses';
import { CoursesModule } from '../courses/courses-module';

@NgModule({
  declarations: [Home],
  imports: [CommonModule, HomeRoutingModule, AboutModule, CoursesModule],
})
export class HomeModule {}
