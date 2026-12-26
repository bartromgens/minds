// Everything about the site that is not text lives here.
// The texts themselves are in src/content/.

const domain = 'minds.romgens.com';
const repo = 'bartromgens/minds';

export const site = {
  title: 'Minds All the Way Up',
  description:
    "Why reality leans toward minds, why we're probably simulated, and why the sky is silent.",
  author: 'Bart Römgens',
  domain,
  url: `https://${domain}`,
  lang: 'en',
  links: {
    repo: `https://github.com/${repo}`,
    discussions: `https://github.com/${repo}/discussions`,
    author: 'https://www.linkedin.com/in/bart-r%C3%B6mgens-b7a19314/',
  },
  // Top navigation. `listen` is shown only when there are podcasts.
  nav: [
    { href: '/', label: 'Essay' },
    { href: '/the-cached-sky/', label: 'Story' },
    { href: '/listen/', label: 'Listen', requires: 'podcasts' },
  ],
  // Quick links into the essay, shown in the header and table of contents.
  quickLinks: [
    { href: '/#glossary', label: 'Glossary' },
    { href: '/#questions-and-answers', label: 'Q&A' },
  ],
} as const;
