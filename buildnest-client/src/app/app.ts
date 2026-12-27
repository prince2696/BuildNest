import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Project {
  id?: string; name: string; client: string; phone: string | null; category: string;
  status: string; amount: number; received: number; notes: string | null;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private http = inject(HttpClient);
  projects = signal<Project[]>([]);
  categories = signal<string[]>([]);
  statuses = signal<string[]>([]);
  filter = signal('');
  editing = signal<Project | null>(null);
  error = signal('');

  shown = computed(() => this.projects().filter(p => !this.filter() || p.category === this.filter()));
  quoted = computed(() => this.shown().reduce((t, p) => t + p.amount, 0));
  balance = computed(() => this.shown().reduce((t, p) => t + p.amount - p.received, 0));

  constructor() {
    this.http.get<{ categories: string[]; statuses: string[] }>('/api/options').subscribe({
      next: o => { this.categories.set(o.categories); this.statuses.set(o.statuses); },
      error: () => this.error.set('Cannot reach the API. Start BuildNest.Api and reload.'),
    });
    this.load();
  }

  load() {
    this.http.get<Project[]>('/api/projects').subscribe(p => this.projects.set(p));
  }

  edit(p?: Project) {
    this.error.set('');
    this.editing.set(p ? { ...p } : {
      name: '', client: '', phone: null, category: this.categories()[0],
      status: 'Enquiry', amount: 0, received: 0, notes: null,
    });
  }

  save(p: Project) {
    this.http.post('/api/projects', p).subscribe({
      next: () => { this.editing.set(null); this.load(); },
      error: () => this.error.set('Not saved. Check the name, client, phone and amounts.'),
    });
  }
}
