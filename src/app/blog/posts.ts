import { Lang, Post } from '../content/types';
import { POSTS } from './posts.generated';

export function postsFor(lang: Lang): Post[] {
  return POSTS.filter((p) => p.lang === lang);
}

export function hasPosts(lang: Lang): boolean {
  return postsFor(lang).length > 0;
}

export function findPost(lang: Lang, slug: string): Post | undefined {
  return postsFor(lang).find((p) => p.slug === slug);
}
