import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { LucideGraduationCap } from '@lucide/angular';
import { contentFor } from '../content/content';
import { Experience, Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { TechLogo } from '../shared/tech-logo';

type KindFilter = 'all' | Experience['kind'];

import { years } from '../shared/years';
import { CvButton } from '../shared/cv-button';

@Component({
  selector: 'app-experience-page',
  imports: [LucideGraduationCap, TechLogo, CvButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-page.html',
})
export class ExperiencePage {
  protected readonly years = years;
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => contentFor(this.lang()));
  // A filter with nothing behind it would just empty the list.
  protected readonly kinds = computed<KindFilter[]>(() => ['all', ...(['entreprise', 'mission', 'freelance'] as const).filter((k) => this.count(k) > 0)]);
  protected readonly kind = signal<KindFilter>('all');
  protected readonly current = computed(() => this.c().experiences.filter((e) => e.current));
  protected readonly list = computed(() => {
    const k = this.kind();
    return this.c().experiences.filter((e) => k === 'all' || e.kind === k);
  });
  protected readonly count = (k: KindFilter) => this.c().experiences.filter((e) => k === 'all' || e.kind === k).length;
  protected readonly initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  constructor() {
    injectSeo()({ page: 'experience', title: 'Expériences & formation', description: 'Le parcours professionnel et la formation de Martinien FOKOUE, ingénieur logiciel web & mobile.' });
  }
}
