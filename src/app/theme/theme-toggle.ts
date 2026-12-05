import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';

/** Dark is the default; the choice is stored and applied before paint by index.html. */
@Component({
  selector: 'app-theme-toggle',
  imports: [LucideSun, LucideMoon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      (click)="toggle()"
      [attr.aria-label]="light() ? 'Passer au thème sombre' : 'Passer au thème clair'"
      class="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-ink"
    >
      <!-- Icons switch in CSS so the prerendered HTML is right for both themes. -->
      <svg lucideSun size="16" aria-hidden="true" class="light:hidden"></svg>
      <svg lucideMoon size="16" aria-hidden="true" class="hidden light:block"></svg>
    </button>
  `,
})
export class ThemeToggle {
  private readonly root = inject(DOCUMENT).documentElement;
  protected readonly light = signal(this.root.classList.contains('light'));

  protected toggle(): void {
    const light = !this.light();
    this.root.classList.toggle('light', light);
    this.light.set(light);
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark');
    } catch {
      // private mode: the choice just isn't remembered
    }
  }
}
