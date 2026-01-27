import { Component } from '@angular/core';

import { Card } from "../../card/card";
import characters from '../../../../assets/data/characters.json';


@Component({
  selector: 'app-card-grid',
  imports: [Card],
  templateUrl: './card-grid.html',
  styles: ``,
})
export class CardGrid {

isPremiumUser : boolean = false; 

characters : any = characters

}

