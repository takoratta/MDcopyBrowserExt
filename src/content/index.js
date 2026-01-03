import { extractMainContent } from '../utils/main-content.js';
import { toMarkdown } from '../utils/markdown.js';

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === 'REQUEST_MARKDOWN') {
    const content = extractMainContent(document);
    const markdown = toMarkdown(content, document.baseURI);
    const html = serializeHtml(content);
    sendResponse({ markdown, html, title: document.title });
  }
});

function serializeHtml(node) {
  if (!node) {
    return '';
  }

  if (node.tagName?.toLowerCase() === 'body') {
    return node.innerHTML;
  }

  return node.outerHTML || node.textContent || '';
}
