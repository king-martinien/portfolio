import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LucideBadgeCheck, LucideGraduationCap } from '@lucide/angular';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { TechLogo } from '../shared/tech-logo';

import { years } from '../shared/years';
import { CvButton } from '../shared/cv-button';

@Component({
  selector: 'app-experience-page',
  imports: [LucideGraduationCap, LucideBadgeCheck, TechLogo, CvButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-page.html',
})
export class ExperiencePage {
  protected readonly years = years;
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => contentFor(this.lang()));
  protected readonly current = computed(() => this.c().experiences.filter((e) => e.current));
  protected readonly firstYear = computed(() => Math.min(...this.c().experiences.map((e) => e.start)));
  protected readonly initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  constructor() {
    injectSeo()({ page: 'experience', title: 'Expériences & formation', description: 'Le parcours professionnel et la formation de Martinien FOKOUE, ingénieur logiciel web & mobile.' });
  }
}
