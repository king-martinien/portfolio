import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Lang, PageKey } from './content/types';

// Temporary page until each real page lands (Tasks 5–8).
@Component({
  selector: 'app-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p>{{ lang() }}:{{ page() }}</p>`,
})
export class Placeholder {
  readonly lang = input.required<Lang>();
  readonly page = input.required<PageKey>();
}
