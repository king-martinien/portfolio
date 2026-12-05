import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideArrowRight, LucideChevronDown, LucideX } from '@lucide/angular';
import { BrandIconComponent } from '../shared/brand-icon';
import { ThemeToggle } from '../theme/theme-toggle';
import { socialIcon } from '../shared/brand-icons';
import { hasPosts } from '../blog/posts';
import { contentFor } from '../content/content';
import { PATHS } from '../content/paths';
import { Lang, PageKey } from '../content/types';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, LucideChevronDown, LucideX, LucideArrowRight, BrandIconComponent, ThemeToggle],
  host: { '(document:keydown.escape)': 'open.set(false)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
})
export class Header {
  readonly lang = input.required<Lang>();
  protected readonly open = signal(false);
  protected readonly ui = computed(() => contentFor(this.lang()).ui);
  protected readonly profile = computed(() => contentFor(this.lang()).profile);
  protected readonly socials = computed(() => contentFor(this.lang()).socials);
  protected readonly socialIcon = socialIcon;
  protected readonly home = computed(() => PATHS[this.lang()].home);
  protected readonly links = computed(() => {
    const lang = this.lang();
    const keys: Exclude<PageKey, 'home'>[] = hasPosts(lang)
      ? ['projects', 'experience', 'blog']
      : ['projects', 'experience'];
    return keys.map((k) => ({ href: PATHS[lang][k], label: this.ui().nav[k] }));
  });
}
