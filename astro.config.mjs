// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import rehypeFigures from './src/plugins/rehype-figures.mjs';
import rehypeHeadingAnchors from './src/plugins/rehype-heading-anchors.mjs';
import { site } from './site.config.ts';

const INTRO = 'src/content/essay/intro.md';

/**
 * The essay intro is written by hand and is not in the repo yet.
 * `astro dev` shows a placeholder; `astro build` refuses to run without it.
 * @returns {import('astro').AstroIntegration}
 */
function requireIntro() {
  return {
    name: 'require-essay-intro',
    hooks: {
      'astro:build:start': () => {
        const body = existsSync(INTRO)
          ? readFileSync(INTRO, 'utf8').replace(/^---[\s\S]*?---/, '').trim()
          : '';
        if (!body) {
          throw new Error(
            `\n\nThe essay intro is missing.\n` +
              `Write it in ${INTRO} (plain Markdown) before building for production.\n` +
              `Local preview still works: npm run dev\n`,
          );
        }
      },
    },
  };
}

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [requireIntro(), sitemap()],
  markdown: {
    processor: unified({
      smartypants: true,
      rehypePlugins: [rehypeHeadingIds, rehypeHeadingAnchors, rehypeFigures],
    }),
  },
});
