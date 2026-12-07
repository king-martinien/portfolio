import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { LucideDownload, LucideLoaderCircle } from '@lucide/angular';

/**
 * CV link that shows a spinner while the PDF downloads, then opens it in a new tab.
 * Without JS it stays a plain link to the PDF.
 */
@Component({
  selector: 'app-cv-button',
  imports: [LucideDownload, LucideLoaderCircle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex' },
  template: `
    <a [href]="href()" target="_blank" rel="noopener" [attr.aria-busy]="busy()" (click)="open($event)" class="btn btn-outline w-full justify-center" [class.btn-lg]="large()">
      @if (busy()) {
        <svg data-spinner lucideLoaderCircle size="16" aria-hidden="true" class="animate-spin motion-reduce:animate-none"></svg>
      } @else {
        <svg lucideDownload size="16" aria-hidden="true"></svg>
      }
      <span class="trim">{{ label() }}</span>
      <span class="sr-only" aria-live="polite">{{ busy() ? 'Téléchargement en cours…' : '' }}</span>
    </a>
  `,
})
export class CvButton {
  readonly href = input.required<string>();
  readonly label = input.required<string>();
  readonly large = input(false);
  protected readonly busy = signal(false);

  protected async open(ev: MouseEvent) {
    // Let modified clicks (new tab, save as…) behave like a normal link.
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
    ev.preventDefault();
    if (this.busy()) return;
    this.busy.set(true);
    try {
      const res = await fetch(this.href());
      if (res.ok) await res.blob(); // now in the HTTP cache: the new tab shows it at once
    } catch {
      // offline or blocked: still try to open it below
    } finally {
      this.busy.set(false);
    }
    // No 'noopener' feature: with it window.open always returns null, which looked like a blocked popup.
    const tab = window.open(this.href(), '_blank');
    if (tab) tab.opener = null;
    else window.location.href = this.href();
  }
}
