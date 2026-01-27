import { Component, Input } from '@angular/core';
import { Button } from "../button/button";
import { Likestat } from "../likestat/likestat";
import { CommonModule, UpperCasePipe } from '@angular/common';
import { Character } from '../../models/character.interface';


@Component({
  selector: 'app-card',
  imports: [CommonModule, Button, Likestat, UpperCasePipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() isPremiumUser: boolean = false;
  @Input() character!: Character;
  btnTxt: string = "like";
  likeCount: number = 0;

  onLike() {
    this.likeCount++;
  }
}
