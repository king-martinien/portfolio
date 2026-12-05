import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../content/types';

/** Project logo on a light tile (most logos are dark on transparent), or initials. */
@Component({
  selector: 'app-project-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex-none' },
  template: `
    @if (project().logo; as logo) {
      <img [src]="logo" alt="" [width]="size()" [height]="size()" class="rounded-xl bg-white object-contain p-1" [style.width.px]="size()" [style.height.px]="size()" />
    } @else {
      <span aria-hidden="true" class="flex items-center justify-center rounded-xl bg-line font-bold text-accent-soft" [style.width.px]="size()" [style.height.px]="size()">{{
        project().initials
      }}</span>
    }
  `,
})
export class ProjectLogo {
  readonly project = input.required<Project>();
  readonly size = input(40);
}
