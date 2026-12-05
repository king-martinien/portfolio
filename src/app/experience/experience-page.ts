import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { LucideDownload, LucideGraduationCap } from '@lucide/angular';
import { ExperienceList } from './experience-list';

@Component({
  selector: 'app-experience-page',
  imports: [ExperienceList, LucideGraduationCap, LucideDownload],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl px-6 py-12"><div class="max-w-3xl">
      <p class="font-mono text-xs tracking-wider text-accent-soft">$ git log --oneline</p>
      <h1 class="mt-2 text-4xl font-bold tracking-tight">{{ c().ui.experiencePageTitle }}</h1>
      <div class="mt-8"><app-experience-list [items]="c().experiences" [lang]="lang()" [detailed]="true" /></div>

      <section data-education class="mt-14" aria-labelledby="education-title">
        <h2 id="education-title" class="flex items-center gap-2 text-xl font-bold">
          <svg lucideGraduationCap size="20" aria-hidden="true" class="text-accent-soft"></svg>{{ c().ui.educationTitle }}
        </h2>
        <ul class="mt-4">
          @for (e of c().education; track e.school + e.start) {
            <li class="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 border-b border-line py-3 text-sm">
              <span class="font-mono text-xs text-muted">{{ e.start ? e.start + ' — ' + (e.end ?? c().ui.since) : '' }}</span>
              <span><b>{{ e.school }}</b><span class="text-muted"> · {{ e.degree }}</span></span>
            </li>
          }
        </ul>
      </section>
      @if (c().profile.cvUrl; as cv) {
        <a [href]="cv" download class="btn btn-outline mt-8"><svg lucideDownload size="16" aria-hidden="true"></svg><span class="trim">{{ c().ui.downloadCv }}</span></a>
      }
    </div></div>
  `,
})
export class ExperiencePage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => contentFor(this.lang()));

  constructor() {
    injectSeo()({ page: 'experience', title: 'Mon parcours', description: 'Le parcours professionnel et la formation de Martinien Fokoue, ingénieur logiciel web & mobile.' });
  }
}
