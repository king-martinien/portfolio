import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { contentFor } from '../content/content';
import { PATHS } from '../content/paths';
import { Lang } from '../content/types';
import { Reveal } from '../motion/reveal.directive';
import { ProjectRow } from './project-row';

@Component({
  selector: 'app-projects-section',
  imports: [ProjectRow, RouterLink, Reveal, LucideArrowRight],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="projects-title">
      <div appReveal>
        <p class="font-mono text-xs tracking-wider text-accent-soft">{{ ui().kickers.projects }}</p>
        <h2 id="projects-title" class="mt-2 text-2xl font-bold">{{ ui().projectsTitle }}</h2>
        <p class="mt-1 font-mono text-xs text-muted">{{ ui().projectsCmd }}</p>
      </div>
      <div class="mt-6">
        @for (p of featured(); track p.id; let i = $index) {
          <app-project-row [project]="p" [index]="i" />
        }
      </div>
      <a [routerLink]="path()" class="mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-accent-soft hover:underline"
        ><span class="trim">{{ ui().seeAll }} ({{ total() }})</span><svg lucideArrowRight size="14" aria-hidden="true"></svg></a
      >
    </section>
  `,
})
export class ProjectsSection {
  readonly lang = input.required<Lang>();
  private readonly content = computed(() => contentFor(this.lang()));
  protected readonly ui = computed(() => this.content().ui);
  protected readonly featured = computed(() => this.content().projects.filter((p) => p.featured));
  protected readonly total = computed(() => this.content().projects.length);
  protected readonly path = computed(() => PATHS[this.lang()].projects);
}
