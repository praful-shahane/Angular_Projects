import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EditProjectRoutingModule } from './edit-project-routing-module';
import { EditProject } from './edit-project';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [EditProject],
  imports: [CommonModule, EditProjectRoutingModule,FormsModule],
})
export class EditProjectModule {}
