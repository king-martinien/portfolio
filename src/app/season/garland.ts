import { afterNextRender, ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { isSnowSeason } from './snow';

const COLORS = ['#22d3ee', '#f43f5e', '#fbbf24', '#4ade80'];
// One 96×24 swag of wire; bulbs sit on the curve (quadratic from y=1 via 17 back to 1).
const BULBS = [16, 48, 80].map((x) => {
  const t = x / 96;
  return { x, y: (1 - t) ** 2 + 34 * t * (1 - t) + t ** 2 };
});

/** December only: string lights along the top edge. Checked in the browser so a December build doesn't keep them all year. */
@Component({
  selector: 'app-garland',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (on()) {
      <div data-garland aria-hidden="true" class="pointer-events-none fixed inset-x-0 top-0 z-50 flex overflow-hidden">
        @for (s of swags; track s) {
          <svg width="96" height="26" viewBox="0 0 96 26" class="flex-none overflow-visible">
            <path d="M0 1Q48 17 96 1" fill="none" stroke="currentColor" stroke-width="1" class="text-edge" />
            @for (b of bulbs; track b.x; let i = $index) {
              <g data-bulb class="garland-bulb" [style.animation-delay.ms]="((s * 3 + i) % 7) * 260" [attr.fill]="color(s * 3 + i)" [style.color]="color(s * 3 + i)">
                <rect [attr.x]="b.x - 1.5" [attr.y]="b.y - 0.5" width="3" height="3" rx="0.5" class="fill-edge" />
                <ellipse [attr.cx]="b.x" [attr.cy]="b.y + 6" rx="2.6" ry="4" />
              </g>
            }
          </svg>
        }
      </div>
    }
  `,
})
export class Garland {
  protected readonly on = signal(false);
  protected readonly swags = Array.from({ length: 32 }, (_, i) => i);
  protected readonly bulbs = BULBS;
  protected color(n: number) {
    return COLORS[n % COLORS.length];
  }

  constructor() {
    afterNextRender(() => this.on.set(isSnowSeason(new Date())));
  }
}
