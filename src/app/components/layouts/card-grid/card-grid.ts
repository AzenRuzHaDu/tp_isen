import { Component, inject } from '@angular/core';

import { Card } from "../../card/card";
import characters from '../../../../assets/data/characters.json';
import { FavoritesService } from '../../../services/favorites';
import { Character } from '../../../models/character.interface';


@Component({
  selector: 'app-card-grid',
  imports: [Card],
  templateUrl: './card-grid.html',
  styles: ``,
})
export class CardGrid {

  isPremiumUser: boolean = false;
  characters: Character[] = characters as Character[];

  // Injection du service
  favoritesService = inject(FavoritesService);

  addToFavorites(character: Character): void {
    this.favoritesService.add(character);
  }
}

