# Minds All the Way Up

Source of [minds.romgens.com](https://minds.romgens.com): the essay
*Minds All the Way Up*, the short story *The Cached Sky*, and AI-generated
podcasts about them.

Disagree? Poke holes in it in [Discussions](https://github.com/bartromgens/minds/discussions).

## Develop

Requires Node 24 (see `.nvmrc`).

```sh
npm ci
npm run dev      # local preview at http://localhost:4321
npm run check    # type and template checks
npm run build    # production build into dist/
```

The production build fails until `src/content/essay/intro.md` exists.

## Add a podcast

Put the audio file in `public/audio/` (or use a direct URL, or a link to an
external page) and add an entry to `src/content/podcasts.yaml`. The Listen page
appears once the list has an entry. GitHub Pages limits files to 100 MB and the
site to 1 GB, so host long audio elsewhere.
