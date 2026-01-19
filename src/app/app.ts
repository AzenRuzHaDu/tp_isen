import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// example pour importer un fichier JSON
import { Card } from "./components/card/card";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tp_isen');
}

