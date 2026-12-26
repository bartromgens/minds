# CLAUDE.md

Static site for the essay "Minds All the Way Up" and the story "The Cached Sky",
at https://minds.romgens.com. Astro, TypeScript (strict), Markdown content
collections. Deployed to GitHub Pages from `main`.

## The texts are the author's

- **Never change the texts unless the issue explicitly asks for it.** That covers
  `src/content/essay/*.md`, `src/content/story/*.md` and the `title`, `subtitle`
  and `tagline` frontmatter. No rewording, shortening, "fixing" or reformatting.
  If you spot a typo or problem, mention it in the PR description instead.
- Do not write the essay intro (`src/content/essay/intro.md`). The author writes it.
  Until it exists, `npm run build` fails on purpose; `npm run dev` still works.
- Podcasts are listed in `src/content/podcasts.yaml`. They are AI-generated and
  the site labels them so; keep that label. An empty list hides the Listen page.

## Where things live

- `site.config.ts`: title, domain, author, links, nav. Change these here only.
- `src/content/`: all texts and the podcast list. `src/content.config.ts`: schemas.
- `src/figures/*.svg`: inline figures, placed in Markdown with
  `<!-- figure: name -->`; captions are in `src/plugins/rehype-figures.mjs`.
- `src/content/notes/*.md`: short optional notes beside the essay, placed with
  `<!-- note: name -->` directly above a paragraph. In the right margin on wide
  screens, a collapsed line under the paragraph on small ones, not printed. Link to Wikipedia where
  an article fits.
- `src/styles/global.css`: all styling, light and dark (`light-dark()`), print.
- `public/og/`: Open Graph images (1200×630 PNG).

## Conventions

- No UI framework, no analytics, no cookies, no third-party requests (fonts are
  self-hosted via `@fontsource-variable`). Keep client-side JS to the one inline
  theme script.
- Accessible by default: semantic HTML, alt text or `<title>`/`<desc>` on SVG,
  AA contrast in both themes, works at 390 px wide.
- Use the Node version in `.nvmrc`; Astro refuses to run on older ones. If `node -v`
  differs, run `. ~/.nvm/nvm.sh && nvm use` in the same command as `npm`.
- Check your work with `npm run check` (types and Astro diagnostics). Run
  `npm run build` too once the intro exists.
- Never commit anything from `drafts/` or other private or unfinished text.
- GitHub Actions: minimal `permissions`, actions pinned to a full commit SHA with
  the version in a comment. Never add secrets to files.
- Work on a branch and open a pull request. Never merge; the author merges.
