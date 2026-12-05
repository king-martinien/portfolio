import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { countByFilter, filterProjects, ProjectFilter } from './project-filter';
import { ProjectRow } from './project-row';

@Component({
  selector: 'app-projects-page',
  imports: [ProjectRow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-6xl px-6 py-12"><div class="max-w-3xl">
      <p class="font-mono text-xs tracking-wider text-accent-soft">{{ ui().projectsCmd }}</p>
      <h1 class="mt-2 text-4xl font-bold tracking-tight">{{ ui().projectsPageTitle }}</h1>
      <div class="mt-8 flex flex-wrap gap-2 font-mono text-xs" role="group" aria-label="Filtrer les projets">
        @for (f of filters; track f) {
          <button
            type="button"
            [attr.data-filter]="f"
            [attr.aria-pressed]="filter() === f"
            (click)="filter.set(f)"
            class="rounded-full border px-3 py-1 transition-colors"
            [class]="filter() === f ? 'border-accent bg-accent text-white' : 'border-edge text-muted hover:text-ink'"
          >
            {{ ui().filters[f] }} · {{ counts()[f] }}
          </button>
        }
      </div>
      <div class="mt-6">
        @for (p of list(); track p.id; let i = $index) {
          <app-project-row [project]="p" [index]="i" />
        }
      </div>
    </div></div>
  `,
})
export class ProjectsPage {
  readonly lang = input.required<Lang>();
  protected readonly filters: ProjectFilter[] = ['all', 'client', 'produit', 'open-source'];
  protected readonly filter = signal<ProjectFilter>('all');
  private readonly content = computed(() => contentFor(this.lang()));
  protected readonly ui = computed(() => this.content().ui);
  protected readonly counts = computed(() => countByFilter(this.content().projects));
  protected readonly list = computed(() => filterProjects(this.content().projects, this.filter()));

  constructor() {
    injectSeo()({ page: 'projects', title: "Ce que j'ai construit", description: 'Sites clients, produits et projets open source de Martinien Fokoue.' });
  }
}
