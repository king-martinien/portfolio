import { ChangeDetectionStrategy, Component, computed, effect, input } from '@angular/core';
import { contentFor } from '../content/content';
import { injectSeo } from '../seo/seo';
import { TechLogo } from '../shared/tech-logo';

/**
 * The 1200×630 link-preview image of a project, as a page: `npm run og` screenshots /og-card/<id>
 * into public/og/<id>.png. Fixed dark colours: headless Chrome may run in light mode.
 */
@Component({
  selector: 'app-og-card',
  imports: [TechLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (project(); as p) {
      <div data-og style="width: 1200px; height: 630px" class="relative flex flex-col justify-between overflow-hidden bg-[#18181b] p-20 text-[#f4f4f5]">
        <svg aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full stroke-white/[0.06] [mask-image:radial-gradient(90%_90%_at_top_right,white,transparent)]">
          <defs><pattern id="og-grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M.5 80V.5H80" fill="none" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#og-grid)" />
        </svg>
        <div class="relative flex items-center gap-8">
          @if (p.logo; as logo) {
            <img [src]="logo" alt="" width="128" height="128" class="size-32 rounded-[22%] object-cover shadow-2xl shadow-black/50" />
          }
          <div>
            <h1 class="text-7xl font-bold tracking-tight">{{ p.name }}</h1>
            <p class="mt-3 font-mono text-2xl text-[#22d3ee]">{{ p.role ?? kind[p.category] }} · {{ p.platform }}</p>
          </div>
        </div>
        <p class="relative max-w-[60rem] text-[2rem] leading-snug text-[#d4d4d8]">{{ nbsp(p.summary) }}</p>
        <div class="relative flex items-end justify-between">
          <ul data-og-stack class="flex flex-wrap gap-3">
            @for (t of p.stack; track t) {
              <li class="inline-flex items-center gap-2.5 rounded-xl border border-[#3f3f46] bg-[#202024] px-4 py-2 text-xl [&_img]:size-6 [&_svg]:size-6">
                <app-tech-logo [name]="t" /><span>{{ t }}</span>
              </li>
            }
          </ul>
          <p class="flex items-center gap-3 text-xl text-[#a1a1aa]">
            <img src="/me.webp" alt="" width="44" height="44" class="size-11 rounded-full object-cover grayscale" />
            martinienfokoue.me
          </p>
        </div>
      </div>
    }
  `,
})
export class OgCard {
  readonly id = input.required<string>();
  protected readonly project = computed(() => contentFor('fr').projects.find((p) => p.id === this.id()));
  // French spacing: keep « : » and « ; » on the line of the word before them.
  protected readonly nbsp = (t: string) => t.replace(/ ([:;!?])/g, '\u00a0$1');
  protected readonly kind = { client: 'Projet client', produit: 'Produit', 'open-source': 'Open source' } as const;

  constructor() {
    const seo = injectSeo();
    effect(() => {
      const p = this.project();
      if (p) seo({ page: 'projects', projectId: p.id, title: p.name, description: p.summary, noindex: true });
    });
  }
}
