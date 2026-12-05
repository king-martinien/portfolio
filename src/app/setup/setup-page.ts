import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';

@Component({
  selector: 'app-setup-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-3xl px-6 py-12">
      <p class="font-mono text-xs tracking-wider text-accent-soft">~/setup</p>
      <h1 class="mt-2 text-4xl font-bold tracking-tight">{{ c().ui.setupTitle }}</h1>
      @for (g of c().setup; track g.label) {
        <section class="mt-10">
          <h2 class="font-mono text-xs uppercase tracking-wider text-muted">{{ g.label }}</h2>
          <ul class="mt-3">
            @for (item of g.items; track item.name) {
              <li>
                <a [href]="item.url" target="_blank" rel="noopener" class="group flex items-center gap-4 border-b border-line py-3">
                  @if (item.icon) {
                    <img [src]="item.icon" alt="" width="32" height="32" class="size-8 rounded-md" />
                  } @else {
                    <span aria-hidden="true" class="flex size-8 items-center justify-center rounded-md bg-line font-mono text-xs text-accent-soft">{{
                      item.name[0]
                    }}</span>
                  }
                  <span class="flex-1">
                    <span class="block font-semibold group-hover:text-accent-soft">{{ item.name }}</span>
                    <span class="block text-sm text-muted">{{ item.usage }}</span>
                  </span>
                  <span class="font-mono text-xs text-accent-soft" aria-hidden="true">↗</span>
                </a>
              </li>
            }
          </ul>
        </section>
      }
    </div>
  `,
})
export class SetupPage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => contentFor(this.lang()));

  constructor() {
    injectSeo()({ page: 'setup', title: 'Mon setup', description: 'Le matériel et les outils avec lesquels je travaille au quotidien.' });
  }
}
