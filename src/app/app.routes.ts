import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import { PATHS } from './content/paths';
import { PageKey } from './content/types';
import { Layout } from './layout/layout';
import { Placeholder } from './placeholder';
import { ProjectsPage } from './projects/projects-page';

const PAGES: Record<PageKey, Type<unknown>> = {
  home: Placeholder,
  projects: ProjectsPage,
  experience: Placeholder,
  blog: Placeholder,
  setup: Placeholder,
};

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    data: { lang: 'fr' },
    children: (Object.keys(PAGES) as PageKey[]).map((page) => ({
      path: PATHS.fr[page].slice(1),
      pathMatch: 'full' as const,
      component: PAGES[page],
      data: { page },
    })),
  },
];
