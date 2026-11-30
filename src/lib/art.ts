import type { ImageMetadata } from 'astro';
import credits from '../data/credits.json';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/art/*.jpg', { eager: true });

/** Returns the processed artwork for a slug from src/data/sources.json. */
export function art(slug: string): ImageMetadata {
  const mod = files[`/src/assets/art/${slug}.jpg`];
  if (!mod) throw new Error(`Missing artwork "${slug}". Run \`npm run fetch:images\`.`);
  return mod.default;
}

export interface Credit {
  file: string;
  page: string;
  license: string;
  artist: string;
  description: string;
}

export function credit(slug: string): Credit {
  const c = (credits as Record<string, Credit>)[slug];
  if (!c) throw new Error(`Missing credit for "${slug}". Run \`npm run fetch:images\`.`);
  return c;
}

export const allCredits = credits as Record<string, Credit>;
