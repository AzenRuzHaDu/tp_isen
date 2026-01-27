import { Routes } from '@angular/router';
import { CardGrid } from './components/layouts/card-grid/card-grid';
import { EpisodePage } from './espisodes/episode-page/episode-page';

export const routes: Routes = [
  { path: '', component: CardGrid },
  { path: 'episodes', component: EpisodePage },
];

