import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BlogSection } from '../blog/blog-section';
import { postsFor } from '../blog/posts';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo } from '../seo/seo';
import { ExperienceList } from '../experience/experience-list';
import { CountUp } from '../motion/count-up.directive';
import { Reveal } from '../motion/reveal.directive';
import { ProjectsSection } from '../projects/projects-section';

@Component({
  selector: 'app-home-page',
  imports: [BlogSection, ProjectsSection, ExperienceList, CountUp, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
})
export class HomePage {
  readonly lang = input.required<Lang>();
  protected readonly c = computed(() => contentFor(this.lang()));
  protected readonly posts = computed(() => postsFor(this.lang()));
  protected readonly initials = computed(() =>
    this.c()
      .profile.name.split(' ')
      .map((w) => w[0])
      .join(''),
  );

  constructor() {
    injectSeo()({
      page: 'home',
      title: 'Développeur web & mobile à Douala',
      description: 'Martinien Fokoue, développeur web & mobile (Angular, Vue, Flutter) basé à Douala. Projets, parcours et contact.',
    });
  }
}
