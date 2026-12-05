import { Project } from '../content/types';

export const CATEGORY_PILL: Record<Project['category'], string> = {
  client: 'bg-[#3b82f626] text-[#93c5fd] light:text-[#1d4ed8]',
  produit: 'bg-[#10b98126] text-[#6ee7b7] light:text-[#047857]',
  'open-source': 'bg-[#f59e0b26] text-[#fcd34d] light:text-[#b45309]',
};

export const CATEGORY_LABEL: Record<Project['category'], string> = { client: 'client', produit: 'produit', 'open-source': 'open source' };
