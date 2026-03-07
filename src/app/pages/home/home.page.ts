import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlugApiService } from '../../core/blug-api.service';

@Component({
  selector: 'app-home-page',
  imports: [AsyncPipe, SlicePipe, DatePipe, RouterLink],
  templateUrl: './home.page.html',
})
export class HomePageComponent {
  #api = inject(BlugApiService);
  protected readonly articles$ = this.#api.listArticles(1);
}
