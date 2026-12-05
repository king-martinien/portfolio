import { FR } from './fr';
import { Lang, SiteContent } from './types';

export function contentFor(_lang: Lang): SiteContent {
  return FR;
}
