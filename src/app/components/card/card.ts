import { Component, Input } from '@angular/core';
import { Button } from "../button/button";

@Component({
  selector: 'app-card',
  imports: [Button],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() character: any;
  btnTxt : string = "like";
  likeCount : number = 0;
  onLike() {
    this.likeCount++;
  }
}
