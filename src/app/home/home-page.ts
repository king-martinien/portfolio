import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LucideMail } from '@lucide/angular';
import { LucideArrowRight, LucideBadgeCheck, LucideGraduationCap, RouterLink } from './deferred-deps';
import { PATHS } from '../content/paths';
import { BlogSection } from '../blog/blog-section';
import { postsFor } from '../blog/posts';
import { contentFor } from '../content/content';
import { Lang } from '../content/types';
import { injectSeo, SITE_URL } from '../seo/seo';
import { ExperienceList } from '../experience/experience-list';
import { CountUp } from '../motion/count-up.directive';
import { Reveal } from '../motion/reveal.directive';
import { ProjectsSection } from '../projects/projects-section';
import { BrandIconComponent } from '../shared/brand-icon';
import { socialIcon } from '../shared/brand-icons';
import { TechLogo } from '../shared/tech-logo';

import { years } from '../shared/years';
import { CvButton } from '../shared/cv-button';

@Component({
  selector: 'app-home-page',
  imports: [BlogSection, ProjectsSection, ExperienceList, CountUp, Reveal, BrandIconComponent, LucideMail, LucideArrowRight, CvButton, RouterLink, TechLogo, LucideGraduationCap, LucideBadgeCheck],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly years = years;
  readonly lang = input.required<Lang>();
  protected readonly socialIcon = socialIcon;
  protected readonly c = computed(() => contentFor(this.lang()));
  /** Splits "des {Angular} apps" into text and chip parts. */
  protected readonly chips = (s: string) => s.split(/\{([^}]+)\}/).map((text, i) => ({ text, chip: i % 2 === 1 })).filter((p) => p.text);
  protected readonly experiencePath = computed(() => PATHS[this.lang()].experience);
  protected readonly posts = computed(() => postsFor(this.lang()));

  constructor() {
    const c = contentFor('fr');
    injectSeo()({
      page: 'home',
      title: 'Ingénieur logiciel et développeur fullstack à Douala',
      description: 'Martinien FOKOUE, ingénieur logiciel et développeur fullstack à Douala : applications web et mobiles avec Angular, Vue, Flutter, NestJS et Java.',
      jsonLd: {
        '@type': 'Person',
        name: c.profile.name,
        alternateName: 'King Martinien',
        jobTitle: 'Ingénieur logiciel et développeur fullstack',
        url: SITE_URL,
        image: `${SITE_URL}/me.jpg`,
        email: `mailto:${c.profile.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Douala', addressCountry: 'CM' },
        sameAs: c.socials.map((s) => s.url),
        alumniOf: [...new Set(c.education.map((e) => e.school))].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
        hasCredential: c.certifications.map((x) => ({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: x.name, url: x.url, recognizedBy: { '@type': 'Organization', name: x.issuer } })),
        knowsAbout: c.stack.flatMap((g) => g.items),
      },
    });
  }
}
