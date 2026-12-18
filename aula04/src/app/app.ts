import { Component, signal } from '@angular/core';
import { Header } from './component/header/header';
import { Main } from './component/main/main';
import { Footer } from './component/footer/footer';

@Component({
  imports: [ Header, Main, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('aula03');
}
