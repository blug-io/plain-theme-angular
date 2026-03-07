import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { BlugApiService } from '../../core/blug-api.service';

@Component({
  selector: 'app-tag-detail-page',
  imports: [AsyncPipe, DatePipe, RouterLink, SlicePipe],
  templateUrl: './tag-detail.page.html',
})
export class TagDetailPageComponent {
  #route = inject(ActivatedRoute);
  #api = inject(BlugApiService);

  protected readonly tag$ = this.#route.paramMap.pipe(
    map((params) => params.get('id') || ''),
    switchMap((id) => this.#api.getTag(id)),
  );

  protected readonly articles$ = this.#api.listArticles(1);
}
