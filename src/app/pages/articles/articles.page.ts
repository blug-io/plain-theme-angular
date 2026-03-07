import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlugApiService } from '../../core/blug-api.service';

@Component({
  selector: 'app-articles-page',
  imports: [AsyncPipe, DatePipe, RouterLink],
  templateUrl: './articles.page.html',
})
export class ArticlesPageComponent {
  #api = inject(BlugApiService);
  protected readonly articles$ = this.#api.listArticles(1);
}
