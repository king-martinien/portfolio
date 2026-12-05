import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { LucideDownload, LucideGraduationCap } from '@lucide/angular';
import { contentFor } from '../content/content';
import { Experience, Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { TechLogo } from '../shared/tech-logo';

type KindFilter = 'all' | Experience['kind'];

@Component({
  selector: 'app-experience-page',
  imports: [LucideGraduationCap, LucideDownload, TechLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-page.html',
})
export class ExperiencePage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => contentFor(this.lang()));
  protected readonly kinds: KindFilter[] = ['all', 'entreprise', 'mission', 'freelance'];
  protected readonly kind = signal<KindFilter>('all');
  protected readonly current = computed(() => this.c().experiences.find((e) => e.current));
  protected readonly list = computed(() => {
    const k = this.kind();
    return this.c().experiences.filter((e) => k === 'all' || e.kind === k);
  });
  protected readonly count = (k: KindFilter) => this.c().experiences.filter((e) => k === 'all' || e.kind === k).length;
  protected readonly initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  constructor() {
    injectSeo()({ page: 'experience', title: 'Mon parcours', description: 'Le parcours professionnel et la formation de Martinien Fokoue, ingénieur logiciel web & mobile.' });
  }
}
