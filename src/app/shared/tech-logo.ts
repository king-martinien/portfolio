import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BrandIconComponent } from './brand-icon';
import { techIcon } from './brand-icons';

// Full-colour logos from devicon (MIT), served from public/tech/.
const LOGOS: Record<string, string> = {
  angular: 'angular', vue: 'vue', tailwind: 'tailwind', 'tailwind css': 'tailwind', typescript: 'typescript',
  flutter: 'flutter', dart: 'dart', 'node.js': 'nodejs', java: 'java', mysql: 'mysql', redis: 'redis',
  docker: 'docker', 'github actions': 'githubactions', firebase: 'firebase', nestjs: 'nestjs',
  postgresql: 'postgresql', 'next.js': 'nextjs', '.net maui': 'dotnet', 'c#': 'csharp', grafana: 'grafana', nuxt: 'nuxtjs', 'spring boot': 'spring', figma: 'figma',
};

export function techLogoUrl(name: string): string | undefined {
  const file = LOGOS[name.toLowerCase()];
  return file && `/tech/${file}.svg`;
}

/** A tech's logo next to its name: colour logo, else monochrome brand icon, else nothing. */
@Component({
  selector: 'app-tech-logo',
  imports: [BrandIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex flex-none' },
  template: `
    @if (url(); as src) {
      <!-- block: an unloaded alt="" image is laid out 0×0 inline, then grows (layout shift). -->
      <img [src]="src" alt="" width="16" height="16" loading="lazy" class="block size-4" />
    } @else if (icon(); as i) {
      <svg appBrandIcon [icon]="i" [colored]="true" class="size-4"></svg>
    }
  `,
})
export class TechLogo {
  readonly name = input.required<string>();
  protected readonly url = computed(() => techLogoUrl(this.name()));
  protected readonly icon = computed(() => techIcon(this.name()));
}
