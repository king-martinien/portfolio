import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import { BlogPage } from './blog/blog-page';
import { PostPage } from './blog/post-page';
import { PATHS } from './content/paths';
import { PageKey } from './content/types';
import { ExperiencePage } from './experience/experience-page';
import { HomePage } from './home/home-page';
import { Layout } from './layout/layout';
import { NotFoundPage } from './not-found/not-found-page';
import { OgCard } from './og/og-card';
import { ProjectsPage } from './projects/projects-page';
import { ProjectDetailPage } from './projects/project-detail-page';

const PAGES: Record<PageKey, Type<unknown>> = {
  home: HomePage,
  projects: ProjectsPage,
  experience: ExperiencePage,
  blog: BlogPage,
};

export const routes: Routes = [
  // Link-preview cards, screenshotted by `npm run og`; dropped from the deployed site after the build.
  { path: 'og-card/:id', component: OgCard },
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
      { path: 'projets/:id', component: ProjectDetailPage, data: { page: 'projects' } },
      { path: 'blog/:slug', component: PostPage, data: { page: 'blog' } },
      { path: '404', component: NotFoundPage },
      { path: '**', component: NotFoundPage },
    ],
  },
];
