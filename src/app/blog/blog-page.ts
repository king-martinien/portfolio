import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentFor } from '../content/content';
import { postPath } from '../content/paths';
import { postDate } from './post-date';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { hasPosts } from './posts';
import { postsFor } from './posts';

@Component({
  selector: 'app-blog-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl px-6 py-12"><div class="max-w-3xl">
      <p class="font-mono text-xs tracking-wider text-accent-soft">$ cat ~/blog/*.md</p>
      <h1 class="mt-2 text-4xl font-bold tracking-tight">{{ ui().blogTitle }}</h1>
      <ul class="mt-8">
        @for (p of posts(); track p.slug) {
          <li class="border-b border-line py-5">
            <p class="font-mono text-xs text-muted">
              <time [attr.datetime]="p.date">{{ date(p.date) }}</time> · {{ p.readingMinutes }} {{ ui().minRead }}
            </p>
            <a [routerLink]="link(p.slug)" class="mt-1 block text-lg font-semibold hover:text-accent-soft">{{ p.title }}</a>
            <p class="mt-1 text-sm text-muted">{{ p.summary }}</p>
          </li>
        } @empty {
          <li class="text-muted">{{ ui().noPosts }}</li>
        }
      </ul>
    </div></div>
  `,
})
export class BlogPage {
  protected readonly date = postDate;
  readonly lang = input.required<Lang>();
  protected readonly ui = computed(() => contentFor(this.lang()).ui);
  protected readonly posts = computed(() => postsFor(this.lang()));
  protected link(slug: string): string {
    return postPath(this.lang(), slug);
  }

  constructor() {
    injectSeo()({ page: 'blog', title: 'Articles', description: 'Articles de Martinien FOKOUE sur le développement web & mobile.', noindex: !hasPosts('fr') });
  }
}
