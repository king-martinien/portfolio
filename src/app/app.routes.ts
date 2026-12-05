import { Routes } from '@angular/router';
import { PATHS } from './content/paths';
import { PageKey } from './content/types';
import { Layout } from './layout/layout';
import { Placeholder } from './placeholder';

const PAGES: PageKey[] = ['home', 'projects', 'experience', 'blog', 'setup'];

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    data: { lang: 'fr' },
    children: PAGES.map((page) => ({ path: PATHS.fr[page].slice(1), pathMatch: 'full' as const, component: Placeholder, data: { page } })),
  },
];
