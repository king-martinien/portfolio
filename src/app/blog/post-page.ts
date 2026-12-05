import { ChangeDetectionStrategy, Component, computed, effect, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { contentFor } from '../content/content';
import { PATHS } from '../content/paths';
import { postDate } from './post-date';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { findPost } from './posts';

@Component({
  selector: 'app-post-page',
  imports: [RouterLink, LucideArrowRight],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl px-6 py-12"><div class="max-w-3xl">
      @if (post(); as p) {
        <article>
          <p class="font-mono text-xs text-muted">
            <time [attr.datetime]="p.date">{{ date(p.date) }}</time> · {{ p.readingMinutes }} {{ ui().minRead }}
          </p>
          <h1 class="mt-2 text-4xl font-bold tracking-tight">{{ p.title }}</h1>
          <!-- Build-time HTML authored in this repo (content/posts), not user input. -->
          <div class="prose-post mt-8" [innerHTML]="p.html"></div>
        </article>
      } @else {
        <p class="text-xl">{{ ui().notFound }}</p>
        <a [routerLink]="home()" class="mt-4 inline-flex items-center gap-1.5 font-mono text-sm text-accent-soft hover:underline"><span class="trim">{{ ui().backHome }}</span><svg lucideArrowRight size="14" aria-hidden="true"></svg></a>
      }
    </div></div>
  `,
})
export class PostPage {
  protected readonly date = postDate;
  readonly lang = input.required<Lang>();
  readonly slug = input.required<string>();
  protected readonly ui = computed(() => contentFor(this.lang()).ui);
  protected readonly post = computed(() => findPost(this.lang(), this.slug()));
  protected readonly home = computed(() => PATHS[this.lang()].home);

  constructor() {
    const seo = injectSeo();
    effect(() => {
      const p = this.post();
      seo(p ? { page: 'blog', slug: p.slug, title: p.title, description: p.summary, type: 'article' } : { page: '404', title: 'Page introuvable', description: this.ui().notFound });
    });
  }
}
