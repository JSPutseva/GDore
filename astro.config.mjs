// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readdir, readFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

/**
 * The artworks are imported with an eager glob, so Vite emits every untouched 1920px original
 * even though the page only references the optimised variants. Remove the unreferenced ones.
 * @returns {import('astro').AstroIntegration}
 */
function pruneUnusedImages() {
  return {
    name: 'prune-unused-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const assets = path.join(out, '_astro');
        const files = await readdir(out, { recursive: true });
        const text = (
          await Promise.all(
            files.filter((f) => /\.(html|css|js|xml|json|webmanifest)$/.test(f)).map((f) => readFile(path.join(out, f), 'utf8')),
          )
        ).join('\n');
        let removed = 0;
        for (const f of await readdir(assets)) {
          if (/\.(jpe?g|png|webp|avif)$/i.test(f) && !text.includes(f)) {
            await rm(path.join(assets, f));
            removed++;
          }
        }
        logger.info(`removed ${removed} unreferenced image(s)`);
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  // Production URL, used for canonical + Open Graph links. Vercel provides VERCEL_PROJECT_PRODUCTION_URL at build time.
  site:
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4321'),
  integrations: [pruneUnusedImages()],
  vite: {
    plugins: [tailwindcss()],
  },
});
