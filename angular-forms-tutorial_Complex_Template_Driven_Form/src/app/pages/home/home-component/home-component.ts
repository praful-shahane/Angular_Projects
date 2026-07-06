import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Example1 } from "../../../template-driven-forms/example1/example1";
import { Example2Component } from "../../../template-driven-forms/example2-component/example2-component";

@Component({
  selector: 'app-home-component',
  imports: [Example2Component], //Example1 we have commented in HTML.
  templateUrl: './home-component.html',
  styleUrl: './home-component.scss',
})
export class HomeComponent {


}
