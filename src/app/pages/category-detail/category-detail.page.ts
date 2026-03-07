import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { BlugApiService } from '../../core/blug-api.service';

@Component({
  selector: 'app-category-detail-page',
  imports: [AsyncPipe, DatePipe, SlicePipe, RouterLink],
  templateUrl: './category-detail.page.html',
})
export class CategoryDetailPageComponent {
  #route = inject(ActivatedRoute);
  #api = inject(BlugApiService);

  protected readonly category$ = this.#route.paramMap.pipe(
    map((params) => params.get('id') || ''),
    switchMap((id) => this.#api.getCategory(id)),
  );

  protected readonly articles$ = this.#api.listArticles(1);
}
