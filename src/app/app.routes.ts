import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import { BlogPage } from './blog/blog-page';
import { PostPage } from './blog/post-page';
import { PATHS } from './content/paths';
import { PageKey } from './content/types';
import { Layout } from './layout/layout';
import { ExperiencePage } from './experience/experience-page';
import { HomePage } from './home/home-page';
import { Placeholder } from './placeholder';
import { ProjectsPage } from './projects/projects-page';

const PAGES: Record<PageKey, Type<unknown>> = {
  home: HomePage,
  projects: ProjectsPage,
  experience: ExperiencePage,
  blog: BlogPage,
  setup: Placeholder,
};

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    data: { lang: 'fr' },
    children: [
      ...(Object.keys(PAGES) as PageKey[]).map((page) => ({
      path: PATHS.fr[page].slice(1),
      pathMatch: 'full' as const,
      component: PAGES[page],
      data: { page },
    })),
      { path: 'blog/:slug', component: PostPage, data: { page: 'blog' } },
    ],
  },
];
