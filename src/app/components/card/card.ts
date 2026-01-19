import { Component } from '@angular/core';
import characters from '../../../assets/data/characters.json';
import { Button } from "../button/button";

@Component({
  selector: 'app-card',
  imports: [Button],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  character = characters[0]; // Premier personnage (Rick Sanchez)
  btnTxt : string = "dislike";
  onLike() {
    this.btnTxt = this.btnTxt === "like" ? "dislike" : "like";
  }
}
