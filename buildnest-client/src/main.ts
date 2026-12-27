import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { App } from './app/app';
import { Admin } from './app/admin';
import { Contact, Products } from './app/pages';
import { Home } from './app/home';

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    provideRouter([
      { path: '', component: Home },
      { path: 'products', component: Products },
      { path: 'contact', component: Contact },
      { path: 'admin', component: Admin },
    ]),
  ],
}).catch(console.error);
