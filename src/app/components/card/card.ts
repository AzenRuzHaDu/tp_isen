import { Component, Input } from '@angular/core';
import { Button } from "../button/button";
import { Likestat } from "../likestat/likestat";
import { UpperCasePipe } from '@angular/common';


@Component({
  selector: 'app-card',
  imports: [Button, Likestat, UpperCasePipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input()
  isPremiumUser : boolean = false; 
  @Input()  character: any
  btnTxt : string = "like";
  likeCount : number = 0;
  onLike() {
    this.likeCount++;
  }
}
