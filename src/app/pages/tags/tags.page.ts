import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlugApiService } from '../../core/blug-api.service';

@Component({
  selector: 'app-tags-page',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './tags.page.html',
})
export class TagsPageComponent {
  #api = inject(BlugApiService);
  protected readonly tags$ = this.#api.listTags(1);
}
