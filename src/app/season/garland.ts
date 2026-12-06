import { afterNextRender, ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { isSnowSeason } from './snow';

const COLORS = ['#22d3ee', '#f43f5e', '#fbbf24', '#4ade80'];
const SWAG = 96; // one 96×26 dip of wire
// Bulbs sit on the wire curve (quadratic from y=1 via 17 back to 1).
const SPOTS = [16, 48, 80].map((x) => {
  const t = x / SWAG;
  return { x, y: (1 - t) ** 2 + 34 * t * (1 - t) + t ** 2 };
});
// 6 layers (bulb spot × even/odd swag), each a tile of 8 swags repeated by an SVG pattern.
// Only the layers' opacity is animated: the GPU fades them, nothing is repainted per frame.
const TILE = SWAG * 8;
const LAYERS = SPOTS.flatMap((spot, i) =>
  [0, 1].map((parity) => ({
    id: `garland-${i}-${parity}`,
    delay: (i * 2 + parity) * 310,
    bulbs: [0, 1, 2, 3].map((k) => {
      const swag = k * 2 + parity;
      return { x: swag * SWAG + spot.x, y: spot.y, color: COLORS[(swag * 3 + i) % COLORS.length] };
    }),
  })),
);

/** December only: string lights along the top edge. Checked in the browser so a December build doesn't keep them all year. */
@Component({
  selector: 'app-garland',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (on()) {
      <div data-garland aria-hidden="true" class="pointer-events-none fixed inset-x-0 top-0 z-50 h-[26px]">
        <svg class="absolute inset-0 size-full">
          <defs>
            <pattern id="garland-wire" [attr.width]="swag" height="26" patternUnits="userSpaceOnUse">
              <path d="M0 1Q48 17 96 1" fill="none" stroke="currentColor" stroke-width="1" class="text-edge" />
            </pattern>
          </defs>
          <rect width="100%" height="26" fill="url(#garland-wire)" />
        </svg>
        @for (l of layers; track l.id) {
          <svg data-twinkle class="garland-layer absolute inset-0 size-full" [style.animation-delay.ms]="l.delay">
            <defs>
              <pattern [attr.id]="l.id" [attr.width]="tile" height="26" patternUnits="userSpaceOnUse">
                @for (b of l.bulbs; track b.x) {
                  <g data-bulb [attr.fill]="b.color">
                    <ellipse [attr.cx]="b.x" [attr.cy]="b.y + 6" rx="5" ry="7" opacity="0.18" />
                    <rect [attr.x]="b.x - 1.5" [attr.y]="b.y - 0.5" width="3" height="3" rx="0.5" class="fill-edge" />
                    <ellipse [attr.cx]="b.x" [attr.cy]="b.y + 6" rx="2.6" ry="4" />
                  </g>
                }
              </pattern>
            </defs>
            <rect width="100%" height="26" [attr.fill]="'url(#' + l.id + ')'" />
          </svg>
        }
      </div>
    }
  `,
})
export class Garland {
  protected readonly on = signal(false);
  protected readonly swag = SWAG;
  protected readonly tile = TILE;
  protected readonly layers = LAYERS;

  constructor() {
    afterNextRender(() => this.on.set(isSnowSeason(new Date())));
  }
}
