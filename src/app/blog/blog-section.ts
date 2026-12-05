import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { contentFor } from '../content/content';
import { postPath } from '../content/paths';
import { postDate } from './post-date';
import { Lang, Post } from '../content/types';
import { Reveal } from '../motion/reveal.directive';

@Component({
  selector: 'app-blog-section',
  imports: [RouterLink, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (latest().length) {
      <section class="border-t border-line py-16" aria-labelledby="blog-title">
        <p appReveal id="blog-title" class="font-mono text-xs tracking-wider text-accent-soft">{{ ui().kickers.blog }}</p>
        <ul class="mt-6">
          @for (p of latest(); track p.slug) {
            <li class="border-b border-line py-4">
              <p class="font-mono text-xs text-muted">
                <time [attr.datetime]="p.date">{{ date(p.date) }}</time> · {{ p.readingMinutes }} {{ ui().minRead }}
              </p>
              <a [routerLink]="link(p.slug)" class="mt-1 block font-semibold hover:text-accent-soft">{{ p.title }}</a>
            </li>
          }
        </ul>
      </section>
    }
  `,
})
export class BlogSection {
  protected readonly date = postDate;
  readonly lang = input.required<Lang>();
  readonly posts = input.required<Post[]>();
  protected readonly ui = computed(() => contentFor(this.lang()).ui);
  protected readonly latest = computed(() => this.posts().slice(0, 3));
  protected link(slug: string): string {
    return postPath(this.lang(), slug);
  }
}
