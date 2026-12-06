import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { countByFilter, filterProjects, ProjectFilter } from './project-filter';
import { ProjectCard } from './project-card';

@Component({
  selector: 'app-projects-page',
  imports: [ProjectCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl px-6 py-12">
      <p class="font-mono text-xs tracking-wider text-accent-soft">{{ ui().projectsCmd }}</p>
      <h1 class="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{{ ui().projectsPageTitle }}</h1>
      <p class="mt-4 max-w-2xl leading-relaxed text-muted">{{ ui().projectsIntro }}</p>
      <p class="sr-only" role="status">{{ list().length }} projets</p>
      <div class="mt-10 flex flex-wrap items-center gap-2 border-b border-line pb-5 text-sm" role="group" aria-label="Filtrer les projets">
        @for (f of filters(); track f) {
          <button
            type="button"
            [attr.data-filter]="f"
            [attr.aria-pressed]="filter() === f"
            (click)="filter.set(f)"
            class="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 transition-colors"
            [class]="filter() === f ? 'border-ink bg-ink text-night' : 'border-line text-muted hover:text-ink'"
          >
            <span class="trim">{{ ui().filters[f] }}</span><span class="trim font-mono text-xs">{{ counts()[f] }}</span>
          </button>
        }
      </div>
      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (p of list(); track p.id) {
          <app-project-card [project]="p" />
        }
      </div>
    </div>
  `,
})
export class ProjectsPage {
  readonly lang = input.required<Lang>();
  // A pill with nothing behind it would just empty the grid.
  protected readonly filters = computed<ProjectFilter[]>(() => ['all', ...(['client', 'produit', 'open-source'] as const).filter((f) => this.counts()[f] > 0)]);
  protected readonly filter = signal<ProjectFilter>('all');
  private readonly content = computed(() => contentFor(this.lang()));
  protected readonly ui = computed(() => this.content().ui);
  protected readonly counts = computed(() => countByFilter(this.content().projects));
  protected readonly list = computed(() => filterProjects(this.content().projects, this.filter()));

  constructor() {
    injectSeo()({ page: 'projects', title: "Ce que j'ai construit", description: 'Sites clients, produits et projets open source de Martinien FOKOUE.' });
  }
}
