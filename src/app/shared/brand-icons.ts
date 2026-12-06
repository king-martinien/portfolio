import {
  siAngular, siAppstore, siClaude, siDart, siDocker, siDotnet, siFirebase, siFlutter, siGithub, siGithubactions, siGoogleplay, siGrafana, siGreensock,
  siMysql, siNestjs, siNodedotjs, siOpenjdk, siPostgresql, siRedis, siTailwindcss, siTypescript, siVuedotjs, siX,
} from 'simple-icons';
import { Social } from '../content/types';

export interface BrandIcon {
  title: string;
  path: string;
  hex?: string;
  viewBox?: string;
}

// Simple Icons dropped LinkedIn; path from Bootstrap Icons (MIT), 16×16 viewBox.
const LINKEDIN: BrandIcon = {
  title: 'LinkedIn',
  viewBox: '0 0 16 16',
  path: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z',
};

const SOCIAL: Record<Social['label'], BrandIcon> = { GitHub: siGithub, LinkedIn: LINKEDIN, X: siX };

const TECH: Record<string, BrandIcon> = {
  angular: siAngular,
  vue: siVuedotjs,
  tailwind: { ...siTailwindcss, title: 'Tailwind CSS' },
  'tailwind css': siTailwindcss,
  gsap: siGreensock,
  typescript: siTypescript,
  flutter: siFlutter,
  dart: siDart,
  'node.js': siNodedotjs,
  java: siOpenjdk,
  mysql: siMysql,
  redis: siRedis,
  docker: siDocker,
  'github actions': siGithubactions,
  claude: siClaude,
  firebase: siFirebase,
  nestjs: siNestjs,
  postgresql: siPostgresql,
  '.net maui': siDotnet,
  grafana: siGrafana,
};

export function socialIcon(label: Social['label']): BrandIcon {
  return SOCIAL[label];
}

export function techIcon(name: string): BrandIcon | undefined {
  return TECH[name.toLowerCase()];
}

/** Brand colour, unless it is too dark to read on the dark background. */
export function iconColor(icon: BrandIcon): string {
  if (!icon.hex) return 'currentColor';
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(icon.hex!.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.12 ? 'currentColor' : `#${icon.hex}`;
}

export const STORE_ICONS = { play: siGoogleplay, apple: siAppstore } as const;
