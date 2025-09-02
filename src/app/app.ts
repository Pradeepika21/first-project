import { Component, Inject, signal } from '@angular/core';
import { Parent } from './parent/parent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('anjular-programs');
  constructor(@Inject('APP_NAME') public appName:string){}
}
