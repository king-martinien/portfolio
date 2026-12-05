import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../content/types';
import { HoverPreview } from './hover-preview.directive';

const PILL: Record<Project['category'], string> = {
  client: 'bg-[#1f6feb26] text-[#8ab4ff]',
  produit: 'bg-[#0e9f8e26] text-[#5fe0cf]',
  'open-source': 'bg-[#9D50BB33] text-[#d3a4f5]',
};
const LABEL: Record<Project['category'], string> = { client: 'client', produit: 'produit', 'open-source': 'open source' };

@Component({
  selector: 'app-project-row',
  imports: [HoverPreview],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let p = project();
    <a
      [href]="p.url"
      target="_blank"
      rel="noopener"
      [appHoverPreview]="p.screenshot"
      class="group flex items-start gap-4 border-b border-line py-4 transition-colors hover:bg-night-2/60"
      [class.opacity-60]="p.archive"
    >
      <span class="w-6 flex-none pt-1 font-mono text-xs text-muted">{{ number() }}</span>
      @if (p.logo) {
        <img [src]="p.logo" alt="" width="40" height="40" class="size-10 flex-none rounded-lg bg-line object-contain" />
      } @else {
        <span aria-hidden="true" class="flex size-10 flex-none items-center justify-center rounded-lg bg-line text-sm font-bold text-accent-soft">{{
          p.initials
        }}</span>
      }
      <span class="min-w-0 flex-1">
        <span class="flex flex-wrap items-center gap-2">
          <span class="font-semibold text-ink group-hover:text-accent-soft">{{ p.name }}</span>
          <span class="rounded-full px-2 py-0.5 text-[10px]" [class]="pill()">{{ label() }}</span>
        </span>
        <span class="mt-1 block text-sm text-muted">{{ p.summary }}</span>
        <span class="mt-1.5 block font-mono text-xs text-muted">{{ p.stack.join(' · ') }}</span>
      </span>
      <span class="flex-none font-mono text-xs text-accent-soft">{{ p.isRepo ? 'github ↗' : '↗' }}</span>
    </a>
  `,
})
export class ProjectRow {
  readonly project = input.required<Project>();
  readonly index = input.required<number>();
  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
  protected readonly pill = computed(() => PILL[this.project().category]);
  protected readonly label = computed(() => LABEL[this.project().category]);
}
