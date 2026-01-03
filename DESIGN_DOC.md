# Design Doc: MD Copy Browser Extension

## Architecture Overview
The extension is a Manifest V3 app with three main parts:
- Content script: extracts main content and converts to Markdown/HTML.
- Popup UI: triggers extraction, copies to clipboard, and downloads Markdown.
- Background service worker: reserved for future actions (currently minimal).

## Data Flow
1. User clicks a popup button.
2. Popup sends `REQUEST_MARKDOWN` to the content script.
3. Content script extracts main content and returns `{ markdown, html, title }`.
4. Popup writes to clipboard (Markdown or rich text) or downloads a `.md` file.

## Extraction Strategy
Fallback order:
1. Semantic node (`article`, `main`, `[role=main]`).
2. Readability extraction (Mozilla Readability).
3. `document.body`.

Quality thresholds:
- Min text length 400
- Min paragraphs 3
- Headings optional
- Link density ≤ 0.35
- Semantic text share ≥ 20%

## Markdown Conversion
Use Turndown + GFM plugin:
- Code blocks: fenced
- Lists, tables, blockquotes supported
- Links/images resolved to absolute URLs
- `hr` converted to `---`

## Rich Text Copy
Clipboard writes:
- Prefer `ClipboardItem` with `text/html` + `text/plain`.
- Fallback to `execCommand('copy')` with HTML/plain data.
- Final fallback to `writeText`.

## File Download
Popup generates a Blob and triggers a download:
- Filename derived from page title, sanitized to kebab-case.
- File extension `.md`.

## Permissions
- `activeTab`, `clipboardWrite`, `<all_urls>` host permissions.
- Content script runs at `document_idle`.

## Testing Plan
- Unit tests for Markdown conversion.
- Add fixtures for links, images, tables, code blocks, and blockquotes.

## Future Enhancements
- Optional site-specific rules.
- Better handling of code blocks and tables from complex DOM.
- Context menu integration.

