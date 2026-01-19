import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
})
export class Button {
   @Input() btnTxt: string = "";

   @Output() like = new EventEmitter<void>();

  sendLike() {
    this.like.emit();
   }
}
