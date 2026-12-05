import { Project } from '../content/types';

export const CATEGORY_PILL: Record<Project['category'], string> = {
  client: 'bg-[#3b82f626] text-[#93c5fd]',
  produit: 'bg-[#10b98126] text-[#6ee7b7]',
  'open-source': 'bg-[#f59e0b26] text-[#fcd34d]',
};

export const CATEGORY_LABEL: Record<Project['category'], string> = { client: 'client', produit: 'produit', 'open-source': 'open source' };
