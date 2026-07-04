import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HoverColor } from './hoverColor/hover-color';

const directives=[
  HoverColor
]

@NgModule({
  declarations: [...directives],
  imports: [CommonModule],
  exports:[
    ...directives
  ]
})
export class DirectivesModule {}
