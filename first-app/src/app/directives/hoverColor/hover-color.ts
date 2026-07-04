import { Directive, ElementRef, HostListener, input } from '@angular/core';

@Directive({
  selector: '[appHoverColor]',
})
export class HoverColor {

  
  // @Input() defaulColor: string ="black"; //Default text color.
  // @Input() hoverColor: string ="orange"; // color on Hover.

  //Using signal
  defaulColor= input<string>('black');
  hoverColor= input<string>('orange');

  constructor(private el : ElementRef) {
    this.setColor(this.defaulColor());
  }
 /**
  *HostListener=> 
   Decorator that declares a DOM event to listen for, and provides a handler method to run when that event occurs.
  Syntax:=>
  @HostLiseter('ListnerName')
  */
  @HostListener('mouseenter') onMouseEnter(){
    this.setColor(this.hoverColor());//Change to hover color on mouse enter.
  }
    @HostListener('mouseleave') onMouseLeave(){
    this.setColor(this.defaulColor());//Change back to default color on mouse leave.
  }

private setColor(color:string){
   this.el.nativeElement.style.color=color;
}
}
