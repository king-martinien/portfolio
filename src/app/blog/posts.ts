import { Lang, Post } from '../content/types';

// Stub until the Markdown pipeline lands (Task 7): same signatures, no posts yet.
export function postsFor(_lang: Lang): Post[] {
  return [];
}

export function hasPosts(lang: Lang): boolean {
  return postsFor(lang).length > 0;
}

export function findPost(lang: Lang, slug: string): Post | undefined {
  return postsFor(lang).find((p) => p.slug === slug);
}
