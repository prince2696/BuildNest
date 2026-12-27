import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catalog } from './catalog';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <h1>Doors, windows, furniture and interiors for your building</h1>
    <p>BuildNest supplies builders and homeowners with PVC and aluminium doors and windows,
      wooden furniture, plywood and interior decor.</p>
    <a routerLink="/products">See our products</a>`,
})
export class Home { }

@Component({
  selector: 'app-products',
  imports: [],
  template: `
    <h1>Products</h1>
    <div class="grid">
      @for (g of catalog; track g.category) {
        <section [id]="g.category">
          <h2>{{ g.category }}</h2>
          <select #s [attr.aria-label]="g.category">
            @for (i of g.items; track i) { <option>{{ i }}</option> }
          </select>
          <button (click)="quote(g.category, s.value)">Get quotation</button>
        </section>
      }
    </div>`,
})
export class Products {
  catalog = catalog;
  private router = inject(Router);

  quote(category: string, item: string) {
    this.router.navigate(['/contact'], { queryParams: { category, item } });
  }
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  template: `
    <h1>Contact us</h1>
    <p>Ask for a quotation and we will call you back.</p>
    @if (sent()) { <p role="status">Your request has been sent.</p> }
    @if (error()) { <p role="alert">{{ error() }}</p> }
    <form #f="ngForm" (ngSubmit)="send()">
      <label>Your name <input name="name" [(ngModel)]="model.name" required maxlength="150" /></label>
      <label>Phone <input name="phone" [(ngModel)]="model.phone" required maxlength="20" /></label>
      <label>Category <select name="category" [(ngModel)]="model.category" (ngModelChange)="model.item = null">
        @for (g of catalog; track g.category) { <option [value]="g.category">{{ g.category }}</option> }
      </select></label>
      <label>Product <select name="item" [(ngModel)]="model.item">
        <option [ngValue]="null">Not sure yet</option>
        @for (i of items(); track i) { <option [ngValue]="i">{{ i }}</option> }
      </select></label>
      <label>Sizes, quantity or other details
        <textarea name="message" [(ngModel)]="model.message" maxlength="1000"></textarea></label>
      <button [disabled]="f.invalid">Request quotation</button>
    </form>`,
})
export class Contact {
  private http = inject(HttpClient);
  private query = inject(ActivatedRoute).snapshot.queryParamMap;
  catalog = catalog;
  sent = signal(false);
  error = signal('');
  model = {
    name: '', phone: '', message: '',
    category: this.query.get('category') ?? catalog[0].category,
    item: this.query.get('item') as string | null,
  };

  items() {
    return catalog.find(g => g.category === this.model.category)?.items ?? [];
  }

  send() {
    this.sent.set(false);
    this.error.set('');
    this.http.post('/api/quotations', this.model).subscribe({
      next: () => this.sent.set(true),
      error: () => this.error.set('Not sent. Check your details and try again.'),
    });
  }
}
