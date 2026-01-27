import { Injectable } from '@angular/core';
import { Character } from '../models/character.interface';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {

  private favorites: Character[] = [];

  add(character: Character): void {
    this.favorites.push(character);
    console.log('Favoris:', this.favorites);
  }

  getAll(): Character[] {
    return this.favorites;
  }
}
