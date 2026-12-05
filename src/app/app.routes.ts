import { Routes } from '@angular/router';
import { PATHS } from './content/paths';
import { Lang, PageKey } from './content/types';
import { Layout } from './layout/layout';
import { Placeholder } from './placeholder';

function segment(lang: Lang, page: PageKey): string {
  const prefix = lang === 'en' ? '/en' : '/';
  return PATHS[lang][page].slice(prefix.length).replace(/^\//, '');
}

function pages(lang: Lang): Routes {
  const keys: PageKey[] = ['home', 'projects', 'experience', 'blog', 'setup'];
  return keys.map((page) => ({ path: segment(lang, page), pathMatch: 'full', component: Placeholder, data: { page } }));
}

export const routes: Routes = [
  { path: 'en', component: Layout, data: { lang: 'en' }, children: pages('en') },
  { path: '', component: Layout, data: { lang: 'fr' }, children: pages('fr') },
];
