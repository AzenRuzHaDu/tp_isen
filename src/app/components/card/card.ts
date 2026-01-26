import { Component } from '@angular/core';
import { Button } from "../button/button";
import characters from '../../../assets/data/characters.json';

@Component({
  selector: 'app-card',
  imports: [Button],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  character = characters[0];
  btnTxt : string = "like";
  likeCount : number = 0;
  onLike() {
    this.likeCount++;
  }
}
