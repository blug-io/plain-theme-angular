import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-nav',
  imports: [RouterLink],
  template: `
    <nav class="mx-auto max-w-[720px] px-6 pt-8">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-gray-200 pb-4">
        <a routerLink="/" class="flex items-center gap-2 no-underline font-semibold">
          <span class="inline-block h-5 w-5 rounded-sm bg-gray-900"></span>
          <span>Blug</span>
        </a>
        <a routerLink="/articles" class="underline decoration-black decoration-wavy underline-offset-2">All Articles</a>
        <a routerLink="/categories" class="underline decoration-black decoration-wavy underline-offset-2">Categories</a>
        <a routerLink="/tags" class="underline decoration-black decoration-wavy underline-offset-2">Tags</a>
        <a routerLink="/about" class="underline decoration-black decoration-wavy underline-offset-2">About</a>
      </div>
    </nav>
  `,
})
export class SiteNavComponent {}
