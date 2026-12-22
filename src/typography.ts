/**
 * Curly quotes for short strings from frontmatter (titles, subtitles), to
 * match what smartypants does for the Markdown body.
 */
export function smartQuotes(text: string): string {
  return text
    .replace(/(^|[\s([{])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{])'/g, '$1‘')
    .replace(/'/g, '’');
}
