import { afterRenderEffect, ChangeDetectionStrategy, Component, computed, DOCUMENT, ElementRef, inject, input, signal, viewChild } from '@angular/core';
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
  host: { '(document:keydown.escape)': 'open() && open.set(false)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
})
export class Header {
  readonly lang = input.required<Lang>();
  protected readonly open = signal(false);
  private readonly bar = viewChild.required<ElementRef<HTMLElement>>('bar');
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly close = viewChild<ElementRef<HTMLButtonElement>>('close');

  constructor() {
    const doc = inject(DOCUMENT);
    let wasOpen = false;
    // Modal menu: focus goes in, the page behind becomes inert, focus comes back to « Menu » on close.
    afterRenderEffect(() => {
      const isOpen = this.open();
      const behind = [this.bar().nativeElement, doc.querySelector('main'), doc.querySelector('footer')];
      for (const node of behind) if (node) (node as HTMLElement).inert = isOpen;
      if (isOpen) this.close()?.nativeElement.focus();
      else if (wasOpen) this.trigger().nativeElement.focus();
      wasOpen = isOpen;
    });
  }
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
