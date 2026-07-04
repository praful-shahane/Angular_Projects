import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Admin } from './admin';
import { FormsModule } from '@angular/forms';
import { Courses } from '../courses/courses';
import { CoursesModule } from '../courses/courses-module';
import { DirectivesModule } from '../../directives/directives-module';

@NgModule({
  declarations: [Admin],
  imports: [CommonModule, AdminRoutingModule, FormsModule , CoursesModule, DirectivesModule],
})
export class AdminModule {}
