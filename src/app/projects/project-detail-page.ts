import { ChangeDetectionStrategy, Component, computed, effect, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideCheck, LucideCode, LucideExternalLink } from '@lucide/angular';
import { contentFor } from '../content/content';
import { PATHS } from '../content/paths';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { BrandIconComponent } from '../shared/brand-icon';
import { techIcon } from '../shared/brand-icons';
import { ProjectLogo } from './project-logo';
import { CATEGORY_LABEL, CATEGORY_PILL } from './project-meta';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, ProjectLogo, BrandIconComponent, LucideArrowLeft, LucideCheck, LucideCode, LucideExternalLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-detail-page.html',
})
export class ProjectDetailPage {
  readonly lang = input.required<Lang>();
  readonly id = input.required<string>();
  private readonly content = computed(() => contentFor(this.lang()));
  protected readonly ui = computed(() => this.content().ui);
  protected readonly t = computed(() => this.ui().projectDetail);
  protected readonly project = computed(() => this.content().projects.find((p) => p.id === this.id()));
  protected readonly back = computed(() => PATHS[this.lang()].projects);
  protected readonly pill = CATEGORY_PILL;
  protected readonly label = CATEGORY_LABEL;
  protected readonly techIcon = techIcon;

  constructor() {
    const seo = injectSeo();
    effect(() => {
      const p = this.project();
      seo(
        p
          ? { page: 'projects', projectId: p.id, title: p.name, description: p.summary }
          : { page: '404', title: 'Page introuvable', description: this.ui().notFound },
      );
    });
  }
}
