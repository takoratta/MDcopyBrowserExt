# Repository Guidelines

## Project Overview
This repository builds a Chrome Extension that extracts the main content of the active page, copies it as rich text, and converts it into clean Markdown for pasting into editors. The goal is high-fidelity content capture (structure, headings, lists, links, code blocks) while avoiding page chrome and ads.

## Content Extraction Strategy
Target pages are blogs, news articles (no interstitial ads), and technical documentation. SNS feeds and infinite-scroll listing pages are out of scope. Use the following fallback order:
- Semantic-first: `article`, `main`, or `[role=main]`
- Readability extraction (Moz Readability-style)
- `document.body` as a last resort
If semantic selection is too small or empty, fall back to Readability. If Readability fails, use the body.
Initial thresholds for deciding “too small” or “low quality”:
- Minimum text length: 400 characters
- Minimum paragraph count: 3
- Heading count: 1+ (headings optional, not required)
- Link density max: 0.35
- Semantic text share of page: 20%+

## Project Structure & Module Organization
Follow a standard Manifest V3 layout:
- `src/background/` for service worker logic (context menus, clipboard handling, messaging)
- `src/content/` for content scripts (DOM extraction, main-content detection)
- `src/popup/` for popup UI (if used)
- `src/utils/` for shared helpers (HTML to Markdown conversion)
- `public/` for icons and static files
- `public/manifest.json` for extension metadata
- `tests/` for automated tests
Keep extraction and Markdown conversion in separate modules to ease testing.

## Build, Test, and Development Commands
Use a modern JS toolchain with Vite and npm scripts:
- `npm install` install dependencies
- `npm run dev` start a watch build for local extension loading
- `npm run build` produce a production bundle for the Chrome Web Store
- `npm run preview` preview the built bundle (if needed)
- `npm test` run unit tests with Vitest

## Coding Style & Naming Conventions
Use ESLint + Prettier with default recommended rules:
- Indentation: 2 spaces
- Filenames: kebab-case (e.g., `main-content-extractor.js`)
- Functions/variables: camelCase; classes/components: PascalCase
- Prefer small, pure functions for extraction/conversion logic

## Testing Guidelines
Use Vitest for unit tests:
- Focus on extraction and Markdown conversion modules
- Place tests in `tests/` or alongside modules using `*.test.js`
- Aim for coverage on edge cases (nested lists, code blocks, tables, links)

## Markdown Conversion Rules
Support tables, code blocks, blockquotes, links, and images. Conversion guidelines:
- Images: include as Markdown image links (`![](<src>)`) using the resolved URL.
- Horizontal rules: convert `hr` to `---`.
- Code: use fenced blocks for `pre > code`; use inline backticks for `code` outside `pre`.
- Tables: convert to Markdown table syntax; do not attempt perfect border alignment.
- Blockquotes: prefix lines with `>` and keep nested quotes readable.
- Links: keep anchor text with the href (`[text](url)`); preserve relative URLs by resolving to absolute.

## Commit & Pull Request Guidelines
Use short, imperative commit messages (e.g., "Add content extractor skeleton"). Keep commits focused and minimal. For PRs, include a summary, testing notes, and screenshots or GIFs for UI changes.

## Configuration & Secrets
Do not commit API keys or tokens. If configuration is required, use `.env` (gitignored) or documented extension config and list required keys here or in `README.md`.
