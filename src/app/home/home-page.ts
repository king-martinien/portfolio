import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideDownload, LucideMail } from '@lucide/angular';
import { PATHS } from '../content/paths';
import { BlogSection } from '../blog/blog-section';
import { postsFor } from '../blog/posts';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { ExperienceList } from '../experience/experience-list';
import { CountUp } from '../motion/count-up.directive';
import { Reveal } from '../motion/reveal.directive';
import { ProjectsSection } from '../projects/projects-section';
import { BrandIconComponent } from '../shared/brand-icon';
import { socialIcon } from '../shared/brand-icons';
import { TechLogo } from '../shared/tech-logo';
import { LucideGraduationCap } from '@lucide/angular';

@Component({
  selector: 'app-home-page',
  imports: [BlogSection, ProjectsSection, ExperienceList, CountUp, Reveal, BrandIconComponent, LucideMail, LucideDownload, LucideArrowRight, RouterLink, TechLogo, LucideGraduationCap],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
})
export class HomePage {
  readonly lang = input.required<Lang>();
  protected readonly socialIcon = socialIcon;
  protected readonly c = computed(() => contentFor(this.lang()));
  protected readonly experiencePath = computed(() => PATHS[this.lang()].experience);
  protected readonly posts = computed(() => postsFor(this.lang()));

  constructor() {
    injectSeo()({
      page: 'home',
      title: 'Ingénieur logiciel web & mobile à Douala',
      description: 'Martinien Fokoue, ingénieur logiciel web & mobile (Angular, Vue, Flutter) basé à Douala. Projets, parcours et contact.',
    });
  }
}
