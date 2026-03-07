import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlugApiService } from '../../core/blug-api.service';

@Component({
  selector: 'app-categories-page',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './categories.page.html',
})
export class CategoriesPageComponent {
  #api = inject(BlugApiService);
  protected readonly categories$ = this.#api.listCategories(1);
}
