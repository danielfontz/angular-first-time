import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  // templateUrl: './app.component.html',
  template: `
    <h1>Olá Alunos!</h1>
    <h3>Bem-vindos(as) ao Angular!</h3>
  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Angular Crud';
}
