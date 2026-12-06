import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lang } from '../content/types';
import { Footer } from './footer';
import { Header } from './header';
import { Snow } from '../season/snow';
import { Garland } from '../season/garland';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Header, Footer, Snow, Garland],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative isolate block' },
  template: `
    <a href="#main" class="sr-only rounded bg-accent px-3 py-2 text-night focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
      Aller au contenu
    </a>
    <svg aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] w-full stroke-ink/[0.07] [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]">
      <defs>
        <pattern id="grid" width="200" height="200" x="50%" y="-1" patternUnits="userSpaceOnUse"><path d="M.5 200V.5H200" fill="none" /></pattern>
      </defs>
      <rect width="100%" height="100%" stroke-width="0" fill="url(#grid)" />
    </svg>
    <app-header [lang]="lang()" />
    <main id="main"><router-outlet /></main>
    <app-footer [lang]="lang()" />
    <app-snow />
    <app-garland />
  `,
})
export class Layout {
  readonly lang = input.required<Lang>();
}
