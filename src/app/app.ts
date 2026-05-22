import { Component, signal } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Livros } from './components/livros/livros';


@Component({
  selector: 'app-root',
  imports: [ HttpClientModule, Livros],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('projetoHarryPotter');
}
