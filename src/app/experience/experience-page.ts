import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { ExperienceList } from './experience-list';

@Component({
  selector: 'app-experience-page',
  imports: [ExperienceList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-3xl px-6 py-12">
      <p class="font-mono text-xs tracking-wider text-accent-soft">$ git log --oneline</p>
      <h1 class="mt-2 text-4xl font-bold tracking-tight">{{ c().ui.experiencePageTitle }}</h1>
      <div class="mt-8"><app-experience-list [items]="c().experiences" [lang]="lang()" [detailed]="true" /></div>
      @if (c().profile.cvUrl; as cv) {
        <a [href]="cv" download class="mt-8 inline-block rounded-full border border-edge px-4 py-2 text-sm hover:border-accent">{{ c().ui.downloadCv }} ↓</a>
      }
    </div>
  `,
})
export class ExperiencePage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => contentFor(this.lang()));

  constructor() {
    injectSeo()({ page: 'experience', title: 'Mon parcours', description: 'Le parcours professionnel de Martinien Fokoue, développeur web & mobile.' });
  }
}
