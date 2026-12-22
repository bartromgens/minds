// Replaces `<!-- figure: name -->` in Markdown with the inline SVG in
// src/figures/name.svg, wrapped in a <figure>. The caption comes from
// `captions` below so the Markdown texts stay untouched.
import { readFileSync } from 'node:fs';
import { visit } from 'unist-util-visit';

const captions = {
  attractor:
    'The layered attractor: from a brute fact to experience, with simulations branching off experience.',
};

const MARKER = /^<!--\s*figure:\s*([a-z0-9-]+)\s*-->$/;

export default function rehypeFigures() {
  return (tree) => {
    visit(tree, 'raw', (node, index, parent) => {
      const match = MARKER.exec(node.value.trim());
      if (!match || !parent || index === undefined) return;
      const name = match[1];
      const url = new URL(`../figures/${name}.svg`, import.meta.url);
      let svg;
      try {
        svg = readFileSync(url, 'utf8');
      } catch {
        throw new Error(`Figure "${name}" not found: expected src/figures/${name}.svg`);
      }
      const caption = captions[name];
      parent.children[index] = {
        type: 'raw',
        value:
          `<figure class="figure figure-${name}">${svg}` +
          (caption ? `<figcaption>${caption}</figcaption>` : '') +
          `</figure>`,
      };
    });
  };
}
