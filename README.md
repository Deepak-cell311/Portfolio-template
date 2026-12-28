# Engineering portfolio directory

A static, accessible, responsive directory of actual public portfolio projects for Deepak-cell311. It replaces the old sample-name/template content and nonfunctional buttons with a searchable index and genuine repository links. No fictional credential, contact submission, AI claim or production readiness claim is invented.

## Run locally

From the repository root with Python 3:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080. On Windows, use `py -3 -m http.server 8080 --bind 127.0.0.1`. Alternatively deploy the root as a static site, with no framework or build steps. The old Home.html path redirects to index.html; no backend, account, database, API key, analytics, contact form or network request is required to filter projects. With JS disabled, all cards remain readable and their links work.

## Maintain

- Edit the project articles in index.html to update factual stack, status and URLs. Status reflects 28 Dec 2026; confirm again before a portfolio presentation.
- Home.css provides responsive grid, contrast-focused styling, visible keyboard focus and reduced-motion handling.
- home.js filters by category and case-insensitive terms using textContent and hidden; no HTML injection or remote API calls.
- Preserve source links and mark merged, local, preview, and live states differently.
- The old template images remain in Git history/current assets but are no longer used by the page. Review provenance before repurposing any of them.

## Verify

Open index.html in desktop and mobile, test keyboard navigation, search, category, no-match and Clear filters, and then disable JS and confirm the cards still appear. Verify project links and actual deployment statuses before sharing. This is a static personal portfolio, not an enterprise application. No AI feature is added merely to make a static links directory appear more complex.

Optional repeatable local browser test (Python HTTP server running in terminal 1):

```bash
npm install --prefix /tmp/portfolio-test playwright@1.66.1
PLAYWRIGHT_MODULE=/tmp/portfolio-test/node_modules/playwright
export PLAYWRIGHT_MODULE
/tmp/portfolio-test/node_modules/.bin/playwright install chromium
node tests/browser-smoke.cjs
```

An existing Chromium executable can be supplied via CHROMIUM_PATH. The test explicitly blocks external HTTP requests; it verifies actual controls and source link markup, not external hosting availability. This is an optional QA dependency, not a site runtime requirement.
