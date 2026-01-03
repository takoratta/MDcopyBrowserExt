# PRD: MD Copy Browser Extension

## Overview
MD Copy is a Chrome Extension that extracts the main content of the active web page, converts it to clean Markdown, and copies it to the clipboard. It also supports copying rich text (HTML) and downloading the Markdown as a `.md` file. The focus is on blog posts, news articles, and technical documentation.

## Goals
- One‑click copy of main content as Markdown.
- Rich text copy for editors that support HTML paste.
- High‑fidelity structure: headings, lists, links, code, tables, blockquotes, images.
- Simple UI with fast feedback and minimal friction.

## Non‑Goals
- Full-page snapshotting or PDF export.
- Social feeds or infinite scroll pages.
- Server-side processing or account features.

## Target Users
- Writers and researchers who clip articles into notes.
- Engineers who paste technical docs into Markdown editors.

## User Stories
- As a user, I can copy a page’s main content as Markdown.
- As a user, I can copy rich text and paste into WYSIWYG editors.
- As a user, I can download the Markdown file with a sensible name.

## Functional Requirements
- Extract main content using semantic-first and Readability fallback.
- Convert HTML to Markdown using GFM rules.
- Resolve relative URLs for links and images.
- Provide clipboard copy for Markdown and rich text.
- Provide Markdown download.
- Show success/failure status in the popup.

## Quality Requirements
- Copy completes in under 2 seconds for typical articles.
- Handles common article structures with minimal noise.
- Safe failure: fall back to plain text if rich copy fails.

## Success Metrics
- ≥90% of tested articles produce readable Markdown without manual edits.
- Rich-text copy works in at least two major editors (e.g., Notion, Google Docs).

## Risks & Mitigations
- Pages with complex layouts: use Readability fallback.
- Clipboard permissions/limitations: provide fallback methods and error messages.

