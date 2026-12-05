import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Project } from '../content/types';

/** The app's real icon (already a full square tile), or initials. */
@Component({
  selector: 'app-project-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex-none' },
  template: `
    @if (project().logo; as logo) {
      <img [src]="logo" alt="" [width]="size()" [height]="size()" class="rounded-[22%] object-cover" [style.width.px]="size()" [style.height.px]="size()" />
    } @else {
      <span aria-hidden="true" class="flex items-center justify-center rounded-[22%] bg-line font-bold text-accent-soft" [style.width.px]="size()" [style.height.px]="size()">{{
        project().initials
      }}</span>
    }
  `,
})
export class ProjectLogo {
  readonly project = input.required<Project>();
  readonly size = input(40);
}
