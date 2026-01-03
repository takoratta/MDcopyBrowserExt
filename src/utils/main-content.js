import { Readability } from '@mozilla/readability';

const THRESHOLDS = {
  minTextLength: 400,
  minParagraphs: 3,
  minHeadings: 1,
  maxLinkDensity: 0.35,
  minSemanticShare: 0.2,
};

function getTextLength(node) {
  return node?.textContent?.trim().length ?? 0;
}

function countElements(node, selector) {
  return node ? node.querySelectorAll(selector).length : 0;
}

function getLinkDensity(node) {
  const textLength = getTextLength(node);
  if (!node || textLength === 0) {
    return 1;
  }

  let linkTextLength = 0;
  node.querySelectorAll('a').forEach((anchor) => {
    linkTextLength += anchor.textContent.trim().length;
  });

  return linkTextLength / textLength;
}

function isLowQuality(node, bodyTextLength) {
  const textLength = getTextLength(node);
  const paragraphCount = countElements(node, 'p');
  const headingCount = countElements(node, 'h1,h2,h3,h4,h5,h6');
  const linkDensity = getLinkDensity(node);
  const semanticShare = bodyTextLength === 0 ? 0 : textLength / bodyTextLength;

  return (
    textLength < THRESHOLDS.minTextLength ||
    paragraphCount < THRESHOLDS.minParagraphs ||
    headingCount < THRESHOLDS.minHeadings ||
    linkDensity > THRESHOLDS.maxLinkDensity ||
    semanticShare < THRESHOLDS.minSemanticShare
  );
}

function extractWithReadability(documentRef) {
  const documentClone = documentRef.cloneNode(true);
  const reader = new Readability(documentClone);
  const article = reader.parse();

  if (!article?.content) {
    return null;
  }

  const container = documentRef.createElement('div');
  container.innerHTML = article.content;
  return container;
}

export function extractMainContent(documentRef) {
  const body = documentRef.body;
  const bodyTextLength = getTextLength(body);
  const semanticNode = documentRef.querySelector('article, main, [role="main"]');

  if (semanticNode && !isLowQuality(semanticNode, bodyTextLength)) {
    return semanticNode;
  }

  const readabilityNode = extractWithReadability(documentRef);
  if (readabilityNode) {
    return readabilityNode;
  }

  return body;
}
