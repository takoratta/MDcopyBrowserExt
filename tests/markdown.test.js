import { describe, expect, test } from 'vitest';
import { toMarkdown } from '../src/utils/markdown.js';

describe('toMarkdown', () => {
  test('returns empty string for empty input', () => {
    expect(toMarkdown(null)).toBe('');
  });

  test('converts links and images with absolute URLs', () => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <p>
        <a href="/docs">Docs</a>
        <img src="/logo.png" alt="Logo" />
      </p>
    `;

    const markdown = toMarkdown(wrapper, 'https://example.com/base/');
    expect(markdown).toContain('[Docs](https://example.com/docs)');
    expect(markdown).toContain('![Logo](https://example.com/logo.png)');
  });
});
