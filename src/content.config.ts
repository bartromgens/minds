import { existsSync } from 'node:fs';
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// The essay and its intro. The intro lives in its own file (intro.md) so
// the production build can refuse to run until it exists.
const essay = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/essay' }),
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    tagline: z.string().optional(),
  }),
});

const story = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/story' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

// Short optional notes beside the essay, placed with `<!-- note: name -->`.
// `more` is the id of the essay heading that says more about it, `wikipedia`
// the article on the same subject. Give at least one.
const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/notes' }),
  schema: z
    .object({
      kind: z.enum(['concept', 'question']),
      title: z.string(),
      more: z.string().optional(),
      wikipedia: z
        .url()
        .startsWith('https://en.wikipedia.org/wiki/')
        .optional(),
    })
    .refine((n) => n.more || n.wikipedia, { message: 'Give `more`, `wikipedia` or both.' }),
});

// Generated podcasts. Each one has either `audio` (a file in public/ or a
// direct URL to an audio file, played with the native player) or `url`
// (an external page). `madeWith` and `prompt` say how it was generated.
// Leave the list empty to hide the Listen page.
const podcasts = defineCollection({
  loader: file('src/content/podcasts.yaml'),
  schema: z
    .object({
      id: z.string(),
      title: z.string(),
      description: z.string().optional(),
      madeWith: z.string().optional(),
      prompt: z.string().optional(),
      date: z.coerce.date(),
      duration: z.string().regex(/^(\d+:)?\d{1,2}:\d{2}$/, 'Use h:mm:ss or mm:ss'),
      audio: z.string().optional(),
      url: z.url().optional(),
    })
    .refine((p) => Boolean(p.audio) !== Boolean(p.url), {
      message: 'Give either `audio` or `url`, not both.',
    })
    .refine((p) => !p.audio?.startsWith('/') || existsSync(`public${p.audio}`), {
      message: 'Audio file not found in public/.',
      path: ['audio'],
    }),
});

export const collections = { essay, story, notes, podcasts };
