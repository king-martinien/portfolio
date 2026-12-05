import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lang } from '../content/types';
import { Footer } from './footer';
import { Header } from './header';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a href="#main" class="sr-only rounded bg-accent px-3 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
      Aller au contenu
    </a>
    <app-header [lang]="lang()" />
    <main id="main"><router-outlet /></main>
    <app-footer [lang]="lang()" />
  `,
})
export class Layout {
  readonly lang = input.required<Lang>();
}
