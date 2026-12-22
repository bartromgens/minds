// Adds a visible "#" link to every h2–h4 so readers can link to a section.
// Runs after Astro's rehypeHeadingIds, so every heading already has an id.
import { visit } from 'unist-util-visit';

export default function rehypeHeadingAnchors() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (!/^h[2-4]$/.test(node.tagName)) return;
      const id = node.properties?.id;
      if (typeof id !== 'string') return;
      const text = textOf(node);
      node.children.push({
        type: 'element',
        tagName: 'a',
        properties: {
          className: ['anchor'],
          href: `#${id}`,
          ariaLabel: `Link to this section: ${text}`,
        },
        children: [{ type: 'text', value: '#' }],
      });
    });
  };
}

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(textOf).join('');
}
