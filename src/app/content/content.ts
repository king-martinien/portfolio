import { EN } from './en';
import { FR } from './fr';
import { Lang, SiteContent } from './types';

export function contentFor(lang: Lang): SiteContent {
  return lang === 'en' ? EN : FR;
}
