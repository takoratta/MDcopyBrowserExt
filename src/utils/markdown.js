import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

function resolveUrl(url, baseUrl) {
  if (!url) {
    return '';
  }

  try {
    return new URL(url, baseUrl).toString();
  } catch {
    return url;
  }
}

export function toMarkdown(rootNode, baseUrl = '') {
  if (!rootNode) {
    return '';
  }

  const service = new TurndownService({
    codeBlockStyle: 'fenced',
    headingStyle: 'atx',
    hr: '---',
  });

  service.use(gfm);

  service.addRule('resolvedLinks', {
    filter: 'a',
    replacement(content, node) {
      const href = resolveUrl(node.getAttribute('href'), baseUrl);
      if (!href) {
        return content;
      }
      return `[${content || href}](${href})`;
    },
  });

  service.addRule('resolvedImages', {
    filter: 'img',
    replacement(_content, node) {
      const alt = node.getAttribute('alt') || '';
      const src = resolveUrl(node.getAttribute('src'), baseUrl);
      if (!src) {
        return '';
      }
      return `![${alt}](${src})`;
    },
  });

  return service.turndown(rootNode);
}
