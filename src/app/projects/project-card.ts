import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideExternalLink } from '@lucide/angular';
import { projectPath } from '../content/paths';
import { Project } from '../content/types';
import { BrandIconComponent } from '../shared/brand-icon';
import { socialIcon } from '../shared/brand-icons';
import { ProjectLogo } from './project-logo';
import { CATEGORY_LABEL, CATEGORY_PILL } from './project-meta';

/** Grid card for /projets. The title link stretches over the card; external links sit above it. */
@Component({
  selector: 'app-project-card',
  imports: [RouterLink, LucideExternalLink, BrandIconComponent, ProjectLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @let p = project();
    <article
      class="group relative flex h-full flex-col rounded-2xl p-5 transition-colors hover:bg-night-2/40"
      [class.opacity-60]="p.archive"
    >
      <div class="flex items-start justify-between gap-3">
        <app-project-logo [project]="p" [size]="44" />
        <div class="flex flex-wrap justify-end gap-1.5">
          @if (p.wip) {
            <span class="inline-flex items-center gap-1 rounded-full border border-edge px-2 py-0.5 font-mono text-[10px] text-muted"
              ><span class="size-1.5 rounded-full bg-running" aria-hidden="true"></span>en cours</span
            >
          }
          @if (p.role) {
            <span data-role class="rounded-full border border-edge px-2 py-0.5 text-[11px] text-muted">{{ p.role }}</span>
          }
          <span class="rounded-full px-2 py-0.5 text-[11px]" [class]="pill()">{{ label() }}</span>
        </div>
      </div>
      <h2 class="mt-5 font-semibold">
        <a [routerLink]="link()" class="after:absolute after:inset-0 after:rounded-2xl group-hover:text-accent-soft">{{ p.name }}</a>
      </h2>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-muted">{{ p.summary }}</p>
      <ul class="mt-5 space-y-1.5 font-mono text-xs text-muted">
        @if (p.site) {
          <li>
            <a [href]="p.site" target="_blank" rel="noopener" class="relative z-10 inline-flex min-h-6 items-center gap-2 hover:text-ink">
              <svg lucideExternalLink size="13" aria-hidden="true"></svg><span class="trim">{{ host(p.site) }}</span><span class="sr-only"> (nouvel onglet)</span>
            </a>
          </li>
        }
        @if (p.repo) {
          <li>
            <a [href]="p.repo" target="_blank" rel="noopener" class="relative z-10 inline-flex min-h-6 items-center gap-2 hover:text-ink">
              <svg appBrandIcon [icon]="github" class="size-3.5"></svg><span class="trim">{{ repoPath(p.repo) }}</span><span class="sr-only"> (nouvel onglet)</span>
            </a>
          </li>
        }
        @if (!p.site && !p.repo) {
          <li>{{ p.platform }}</li>
        }
      </ul>
    </article>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  protected readonly link = computed(() => projectPath('fr', this.project().id));
  protected readonly pill = computed(() => CATEGORY_PILL[this.project().category]);
  protected readonly label = computed(() => CATEGORY_LABEL[this.project().category]);
  protected readonly github = socialIcon('GitHub');
  protected host = (url: string) => new URL(url).host.replace(/^www\./, '');
  protected repoPath = (url: string) => new URL(url).pathname.slice(1);
}
