import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="hero">
      <div class="intro">
        <h1>Rooms made to live in</h1>
        <p class="subtitle">Furniture, doors, windows, plywood and interior decor for your home and building.</p>
        <p><a class="cta" routerLink="/products">See our products</a>
          <a class="cta plain" routerLink="/contact">Get a quotation</a></p>
      </div>
      <img src="hero.jpg" alt="Grey armchair and footstool in a dark green room" />
    </div>`,
})
export class Home { }
