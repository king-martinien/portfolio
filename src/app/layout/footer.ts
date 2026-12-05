import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { hasPosts } from '../blog/posts';
import { contentFor } from '../content/content';
import { PATHS } from '../content/paths';
import { Lang, PageKey } from '../content/types';

interface FooterLink {
  label: string;
  href: string;
  external: boolean;
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class Footer {
  readonly lang = input.required<Lang>();
  protected readonly content = computed(() => contentFor(this.lang()));
  protected readonly year = new Date().getFullYear();
  protected readonly links = computed<FooterLink[]>(() => {
    const lang = this.lang();
    const ui = this.content().ui;
    const keys: Exclude<PageKey, 'home'>[] = hasPosts(lang)
      ? ['projects', 'experience', 'blog', 'setup']
      : ['projects', 'experience', 'setup'];
    return [
      ...keys.map((k) => ({ label: ui.nav[k], href: PATHS[lang][k], external: false })),
      ...this.content()
        .socials.filter((s) => s.label !== 'X')
        .map((s) => ({ label: s.label, href: s.url, external: true })),
    ];
  });
}
