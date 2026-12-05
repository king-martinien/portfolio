import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentFor } from '../content/content';
import { injectSeo } from '../seo/seo';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl px-6 py-24"><div class="max-w-3xl">
      <p class="font-mono text-sm text-accent-soft">$ cd {{ '…' }}<br />bash: no such file or directory (404)</p>
      <h1 class="mt-4 text-3xl font-bold">{{ ui.notFound }}</h1>
      <a routerLink="/" class="mt-6 inline-block font-mono text-sm text-accent-soft hover:underline">{{ ui.backHome }} →</a>
    </div></div>
  `,
})
export class NotFoundPage {
  protected readonly ui = contentFor('fr').ui;

  constructor() {
    injectSeo()({ page: '404', title: 'Page introuvable', description: "Cette page n'existe pas." });
  }
}
