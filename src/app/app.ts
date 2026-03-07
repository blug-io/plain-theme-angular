import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteNavComponent } from './shared/site-nav.component';
import { SiteFooterComponent } from './shared/site-footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteNavComponent, SiteFooterComponent],
  template: `
    <app-site-nav></app-site-nav>
    <router-outlet></router-outlet>
    <app-site-footer></app-site-footer>
  `,
})
export class App {}
