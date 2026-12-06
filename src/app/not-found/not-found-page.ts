import { afterNextRender, ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideFolderOpen, LucideHouse } from '@lucide/angular';
import { contentFor } from '../content/content';
import { PATHS } from '../content/paths';
import { injectSeo } from '../seo/seo';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, LucideArrowRight, LucideHouse, LucideFolderOpen],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div class="grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div class="max-w-xl">
          <div class="rounded-xl border border-line bg-night-2/60 p-4 font-mono text-xs leading-relaxed">
            <p><span class="text-accent-soft">$</span> cd <span class="break-all text-ink">{{ path() }}</span></p>
            <p class="text-muted">bash: cd: no such file or directory</p>
          </div>
          <h1 class="mt-8 text-3xl font-bold tracking-tight md:text-4xl">{{ ui.notFound }}</h1>
          <p class="mt-3 text-muted">Le lien est peut-être ancien, ou l'adresse contient une faute de frappe.</p>
          <div class="mt-8 flex flex-wrap gap-3 text-sm">
            <a routerLink="/" class="btn btn-primary btn-lg"><svg lucideHouse size="16" aria-hidden="true"></svg><span class="trim">{{ ui.backHome }}</span></a>
            <a [routerLink]="paths.projects" class="btn btn-outline btn-lg"><svg lucideFolderOpen size="16" aria-hidden="true"></svg><span class="trim">Voir les projets</span></a>
          </div>
          <nav data-suggest aria-label="Pages du site" class="mt-10 border-t border-line pt-6 text-sm">
            <p class="font-mono text-xs text-muted">Vous cherchiez peut-être :</p>
            <ul class="mt-2">
              @for (s of suggestions; track s.href) {
                <li>
                  <a [routerLink]="s.href" class="group flex items-center justify-between border-b border-line py-3 last:border-0 hover:text-accent-soft">
                    <span class="trim">{{ s.label }}</span><svg lucideArrowRight size="16" aria-hidden="true" class="text-muted transition-transform group-hover:translate-x-0.5"></svg>
                  </a>
                </li>
              }
            </ul>
          </nav>
        </div>
        <p data-code aria-hidden="true" class="hidden select-none font-mono text-[10rem] font-bold leading-none tracking-tighter text-line md:block">404</p>
      </div>
    </div>
  `,
})
export class NotFoundPage {
  protected readonly ui = contentFor('fr').ui;
  protected readonly paths = PATHS.fr;
  protected readonly path = signal('…');
  protected readonly suggestions = [
    { href: PATHS.fr.home, label: 'Accueil' },
    { href: PATHS.fr.projects, label: "Projets : ce que j'ai construit" },
    { href: PATHS.fr.experience, label: 'Parcours et formation' },
  ];

  constructor() {
    const doc = inject(DOCUMENT);
    // Prerendered once for every missing URL: the real path is only known in the browser.
    afterNextRender(() => {
      const raw = doc.location.pathname;
      let shown = raw;
      try { shown = decodeURI(raw); } catch { /* malformed %-escape: show it raw */ }
      this.path.set(shown);
    });
    injectSeo()({ page: '404', title: 'Page introuvable', description: "Cette page n'existe pas." });
  }
}
