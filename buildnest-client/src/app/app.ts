import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <strong>BuildNest</strong>
      <nav>
        <a routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        <a routerLink="/products" routerLinkActive="on">Products</a>
        <a routerLink="/contact" routerLinkActive="on">Contact us</a>
      </nav>
    </header>
    <main><router-outlet /></main>`,
})
export class App { }
