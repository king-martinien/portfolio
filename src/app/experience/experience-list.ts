import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { contentFor } from '../content/content';
import { Experience, Lang } from '../content/types';

import { years } from '../shared/years';

@Component({
  selector: 'app-experience-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (c of current(); track c.company) {
      <div data-current class="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2 rounded-xl border border-accent/40 px-4 py-3 text-sm">
        <span class="running-dot size-2 flex-none rounded-full bg-running" aria-hidden="true"></span>
        @if (c.logo; as logo) {<img data-company-logo [src]="logo" alt="" width="20" height="20" loading="lazy" class="size-5 flex-none rounded object-cover" />}
        <span class="font-mono text-xs text-running">running</span>
        <span><b>{{ c.company }}</b><span class="text-muted"> · {{ c.role }}</span></span>
        <span class="ml-auto font-mono text-xs text-muted">{{ ui().since }} {{ c.start }}</span>
        @if (detailed()) {
          <p class="w-full text-muted">{{ c.summary }}</p>
          <p class="w-full font-mono text-xs text-muted">{{ c.stack.join(' · ') }}</p>
        }
      </div>
    }
    <ul class="mt-4">
      @for (e of past(); track e.company + e.start) {
        @if (compact()) {
          <li data-row class="border-b border-line py-3 text-sm last:border-0">
            <p class="flex items-center justify-between gap-2"><span class="flex items-center gap-2">@if (e.logo; as logo) {<img data-company-logo [src]="logo" alt="" width="20" height="20" loading="lazy" class="size-5 flex-none rounded object-cover" />}<b>{{ e.company }}</b></span><span class="rounded border border-edge px-1.5 font-mono text-[10px] text-muted">{{ ui().kinds[e.kind] }}</span></p>
            <p class="text-muted">{{ e.role }}</p>
            <p class="mt-0.5 font-mono text-[11px] text-muted">{{ years(e.start, e.end, '') }}</p>
          </li>
        } @else {
          <li data-row class="grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-x-4 border-b border-line py-3 text-sm">
            <span class="font-mono text-xs text-muted">{{ years(e.start, e.end, '') }}</span>
            <span class="flex items-center gap-2">@if (e.logo; as logo) {<img data-company-logo [src]="logo" alt="" width="20" height="20" loading="lazy" class="size-5 flex-none rounded object-cover" />}<span><b>{{ e.company }}</b><span class="text-muted"> · {{ e.role }}</span></span></span>
            <span class="rounded border border-edge px-2 py-0.5 font-mono text-[10px] text-muted">{{ ui().kinds[e.kind] }}</span>
            @if (detailed()) {
              <p class="col-start-2 col-end-4 mt-1 text-muted">{{ e.summary }}</p>
              <p class="col-start-2 col-end-4 font-mono text-xs text-muted">{{ e.stack.join(' · ') }}</p>
            }
          </li>
        }
      }
    </ul>
  `,
})
export class ExperienceList {
  protected readonly years = years;
  readonly items = input.required<Experience[]>();
  readonly lang = input.required<Lang>();
  readonly detailed = input(false);
  /** Narrow sidebar layout (home page). */
  readonly compact = input(false);
  protected readonly ui = computed(() => contentFor(this.lang()).ui);
  protected readonly current = computed(() => this.items().filter((e) => e.current));
  protected readonly past = computed(() => this.items().filter((e) => !e.current));
}
