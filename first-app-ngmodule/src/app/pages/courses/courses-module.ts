import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CoursesRoutingModule } from './courses-routing-module';
import { Courses } from './courses';

// const components = [Courses];

@NgModule({
  // declarations: [...components],
  declarations:[Courses],
  imports: [CommonModule, CoursesRoutingModule],
  // exports:[...components]
  exports:[Courses]
})
export class CoursesModule {}
