import { ChangeDetectionStrategy, Component, computed, effect, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideDiamond, LucideCode, LucideExternalLink } from '@lucide/angular';
import { contentFor } from '../content/content';
import { PATHS } from '../content/paths';
import { Lang } from '../content/types';
import { injectSeo, SITE_URL } from '../seo/seo';
import { TechLogo } from '../shared/tech-logo';
import { BrandIconComponent } from '../shared/brand-icon';
import { STORE_ICONS } from '../shared/brand-icons';
import { ProjectLogo } from './project-logo';
import { CATEGORY_LABEL, CATEGORY_PILL } from './project-meta';

const png = (src: string) => src.replace(/\.(webp|svg)$/, '.png');

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, ProjectLogo, TechLogo, LucideArrowLeft, LucideDiamond, LucideCode, LucideExternalLink, BrandIconComponent],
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
  protected readonly stores = STORE_ICONS;

  constructor() {
    const seo = injectSeo();
    effect(() => {
      const p = this.project();
      seo(
        p
          ? {
              page: 'projects',
              projectId: p.id,
              title: p.name,
              description: p.summary,
              // Link previews ignore SVG: those fall back to the site card.
              // link previews and Google ignore WebP/SVG: every logo has a PNG twin
              image: p.logo ? { url: png(p.logo), alt: `Logo ${p.name}`, square: true } : undefined,
              jsonLd: {
                '@type': 'SoftwareApplication',
                name: p.name,
                description: p.summary,
                applicationCategory: 'BusinessApplication',
                operatingSystem: p.platform,
                ...(p.site ? { url: p.site } : {}),
                ...(p.logo ? { image: SITE_URL + png(p.logo) } : {}),
                author: { '@type': 'Person', name: 'Martinien FOKOUE', url: SITE_URL },
              },
            }
          : { page: '404', title: 'Page introuvable', description: this.ui().notFound },
      );
    });
  }
}
