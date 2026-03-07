import { Component, computed, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { BlugApiService } from '../../core/blug-api.service';

@Component({
  selector: 'app-article-detail-page',
  imports: [AsyncPipe, DatePipe],
  templateUrl: './article-detail.page.html',
})
export class ArticleDetailPageComponent {
  #route = inject(ActivatedRoute);
  #api = inject(BlugApiService);

  protected readonly article$ = this.#route.paramMap.pipe(
    map((params) => params.get('id') || ''),
    switchMap((id) => this.#api.getArticle(id)),
  );

  protected readonly resolvedHtml = (article: { content?: string; subtitle?: string }) => {
    if (article.content && article.content.trim().length > 0) {
      return article.content;
    }

    const subtitle = article.subtitle || 'No article body content was returned by the API.';
    return `<p>${subtitle}</p>`;
  };
}
