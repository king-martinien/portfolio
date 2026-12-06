import { Routes } from '@angular/router';
import { PATHS } from './content/paths';
import { HomePage } from './home/home-page';
import { Layout } from './layout/layout';

// Only the home is in the main bundle (it is the landing page and the LCP); every other page loads when visited.
export const routes: Routes = [
  // Link-preview cards, screenshotted by `npm run og`; dropped from the deployed site after the build.
  { path: 'og-card/:id', loadComponent: () => import('./og/og-card').then((m) => m.OgCard) },
  {
    path: '',
    component: Layout,
    data: { lang: 'fr' },
    children: [
      { path: '', pathMatch: 'full', component: HomePage, data: { page: 'home' } },
      { path: PATHS.fr.projects.slice(1), pathMatch: 'full', loadComponent: () => import('./projects/projects-page').then((m) => m.ProjectsPage), data: { page: 'projects' } },
      { path: PATHS.fr.experience.slice(1), pathMatch: 'full', loadComponent: () => import('./experience/experience-page').then((m) => m.ExperiencePage), data: { page: 'experience' } },
      { path: PATHS.fr.blog.slice(1), pathMatch: 'full', loadComponent: () => import('./blog/blog-page').then((m) => m.BlogPage), data: { page: 'blog' } },
      { path: 'projets/:id', loadComponent: () => import('./projects/project-detail-page').then((m) => m.ProjectDetailPage), data: { page: 'projects' } },
      { path: 'blog/:slug', loadComponent: () => import('./blog/post-page').then((m) => m.PostPage), data: { page: 'blog' } },
      { path: '404', loadComponent: () => import('./not-found/not-found-page').then((m) => m.NotFoundPage) },
      { path: '**', loadComponent: () => import('./not-found/not-found-page').then((m) => m.NotFoundPage) },
    ],
  },
];
