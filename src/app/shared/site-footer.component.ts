import { Component } from '@angular/core';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="mx-auto max-w-[720px] px-6 pb-12 text-center">
      <p class="text-sm text-gray-500 mb-8">
        Powered by
        <a href="https://blug.io" class="underline decoration-black decoration-wavy underline-offset-2">Blug</a>
      </p>
    </footer>
  `,
})
export class SiteFooterComponent {}
