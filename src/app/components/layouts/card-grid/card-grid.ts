import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from "../../card/card";
import characters from '../../../../assets/data/characters.json';

@Component({
  selector: 'app-card-grid',
  imports: [CommonModule, Card],
  templateUrl: './card-grid.html',
  styles: ``,
})
export class CardGrid {
  characters = characters;
}
