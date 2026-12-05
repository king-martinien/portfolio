import { RenderMode, ServerRoute } from '@angular/ssr';
import { postsFor } from './blog/posts';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => postsFor('fr').map((p) => ({ slug: p.slug })),
  },
  // Unknown URLs: nginx serves the prerendered /404 page; the client router handles in-app misses.
  { path: '**', renderMode: RenderMode.Client },
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'projets', renderMode: RenderMode.Prerender },
  { path: 'parcours', renderMode: RenderMode.Prerender },
  { path: 'blog', renderMode: RenderMode.Prerender },
  { path: 'setup', renderMode: RenderMode.Prerender },
  { path: '404', renderMode: RenderMode.Prerender },
];
