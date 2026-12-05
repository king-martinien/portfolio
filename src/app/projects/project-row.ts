import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowUpRight } from '@lucide/angular';
import { projectPath } from '../content/paths';
import { Project } from '../content/types';
import { HoverPreview } from './hover-preview.directive';
import { ProjectLogo } from './project-logo';
import { CATEGORY_LABEL, CATEGORY_PILL } from './project-meta';

@Component({
  selector: 'app-project-row',
  imports: [HoverPreview, RouterLink, LucideArrowUpRight, ProjectLogo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let p = project();
    <a
      [routerLink]="link()"
      [appHoverPreview]="p.screenshot"
      class="group flex items-start gap-4 border-b border-line py-4 transition-colors hover:bg-night-2/60"
      [class.opacity-60]="p.archive"
    >
      <span class="w-6 flex-none pt-1 font-mono text-xs text-muted">{{ number() }}</span>
      <app-project-logo [project]="p" />
      <span class="min-w-0 flex-1">
        <span class="flex flex-wrap items-center gap-2">
          <span class="font-semibold text-ink group-hover:text-accent-soft">{{ p.name }}</span>
          <span class="rounded-full px-2 py-0.5 text-[10px]" [class]="pill()">{{ label() }}</span>
          @if (p.wip) {
            <span data-wip class="inline-flex items-center gap-1 rounded-full border border-edge px-2 py-0.5 font-mono text-[10px] text-muted"
              ><span class="size-1.5 rounded-full bg-running" aria-hidden="true"></span>en cours</span
            >
          }
        </span>
        <span class="mt-1 block text-sm text-muted">{{ p.summary }}</span>
        <span class="mt-1.5 block font-mono text-xs text-muted">{{ p.stack.join(' · ') }}</span>
      </span>
      <svg lucideArrowUpRight size="18" aria-hidden="true" class="flex-none text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"></svg>
    </a>
  `,
})
export class ProjectRow {
  readonly project = input.required<Project>();
  readonly index = input.required<number>();
  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
  protected readonly pill = computed(() => CATEGORY_PILL[this.project().category]);
  protected readonly label = computed(() => CATEGORY_LABEL[this.project().category]);
  protected readonly link = computed(() => projectPath('fr', this.project().id));
}
