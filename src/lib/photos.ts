// Every photo in src/assets, by file name without .webp: photo('founders'). Names are unique across folders.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{webp,jpg,jpeg,png,avif}', { eager: true });
const byName = Object.fromEntries(Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace(/\.\w+$/, ''), m.default]));

export function photo(name: string): ImageMetadata {
  const img = byName[name.replace(/^.*\//, '').replace(/\.\w+$/, '')];
  if (!img) throw new Error(`Photo "${name}" not found in src/assets/`);
  return img;
}
