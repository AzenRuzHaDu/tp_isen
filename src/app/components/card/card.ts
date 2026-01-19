import { Component } from '@angular/core';
import characters from '../../../assets/data/characters.json';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  character = characters[0]; // Premier personnage (Rick Sanchez)
}
