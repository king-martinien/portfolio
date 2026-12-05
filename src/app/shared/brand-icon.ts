import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BrandIcon, iconColor } from './brand-icons';

/** <svg appBrandIcon [icon]="..."> — decorative brand logo; give the parent link its accessible name. */
@Component({
  selector: 'svg[appBrandIcon]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.viewBox]': 'icon().viewBox ?? "0 0 24 24"',
    '[attr.fill]': 'colored() ? color() : "currentColor"',
    'aria-hidden': 'true',
    focusable: 'false',
  },
  template: `<svg:path [attr.d]="icon().path" />`,
})
export class BrandIconComponent {
  readonly icon = input.required<BrandIcon>();
  readonly colored = input(false);
  protected readonly color = computed(() => iconColor(this.icon()));
}
