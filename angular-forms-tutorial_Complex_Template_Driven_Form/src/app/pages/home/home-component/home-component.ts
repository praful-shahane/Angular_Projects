import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Example1 } from "../../../template-driven-forms/example1/example1";
import { Example2Component } from "../../../template-driven-forms/example2-component/example2-component";
import { Reactiveexample1Component } from "../../../reactive-forms/reactiveexample1-component/reactiveexample1-component";
import { Reactiveexample2Component } from "../../../reactive-forms/reactiveexample2-component/reactiveexample2-component";

@Component({
  selector: 'app-home-component',
  imports: [ Reactiveexample2Component], //Example1,Example2Component,Reactiveexample1Component we have commented in HTML.
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
})
export class HomeComponent {


}
