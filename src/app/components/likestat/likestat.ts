import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-likestat',
  imports: [],
  templateUrl: './likestat.html',
  styleUrl: './likestat.css',
})
export class Likestat {
  @Input()
  likeCount : number = 0;  
}
