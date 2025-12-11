# Amazon URL Cleaner

A tiny, privacy‑friendly UserScript (for Violentmonkey/Tampermonkey) that cleans Amazon product links. It converts long, tracking‑heavy URLs into a canonical, minimal form and preserves only a small, useful allow‑list of query parameters.

## What it does

- Normalizes product links to the canonical path: `/dp/ASIN`
- Removes tracking, referral, and unrelated parameters
- Preserves only a tiny allow‑list:
  - `th` — variation selector (e.g., color/size)
  - `psc` — product sub‑choice
  - `language` — locale preference
- Keeps the URL hash fragment intact (harmless and sometimes user‑meaningful)
- Runs at `document-start` and uses history replacement so tracking URLs don’t fill your back history

Examples:

```
https://www.amazon.com/Some-Title/dp/B07XJ8C8F5/ref=s9_acsd_...&tag=aff-20&_encoding=UTF8
→ https://www.amazon.com/dp/B07XJ8C8F5

https://www.amazon.de/-/en/Title/dp/B07XJ8C8F5/?th=1&ref_=abc&pf_rd_p=...
→ https://www.amazon.de/dp/B07XJ8C8F5?th=1
```

## Installation

Option A — One‑click via raw URL (recommended)
1. Install Violentmonkey (recommended) or Tampermonkey.
2. Open this raw install/update URL in your browser and confirm the installation:
   https://raw.githubusercontent.com/IceCuBear/AmazonURLCleaner/refs/heads/main/AmazonURLCleaner.user.js

Option B — Manual
1. Install Violentmonkey or Tampermonkey.
2. Create a new userscript and paste the contents of `AmazonURLCleaner.user.js`.
3. Save and enable the script.

## Usage

Just browse Amazon as usual. The script runs automatically on Amazon domains (`*.amazon.*`, both HTTP and HTTPS) and cleans product URLs the moment pages load.

- If the current page isn’t a product page, nothing happens.
- On product pages, the URL is normalized to `/dp/ASIN` and only allowed parameters are kept.
- The redirect uses `window.location.replace()` so the original tracking URL won’t clutter your history.

## How it works

- Detects `/dp/` product routes and extracts the ASIN via a robust regex.
- Rebuilds the path as `/dp/ASIN`.
- Recreates the query string with only allow‑listed parameters.
- Preserves the hash fragment.
- Replaces the current URL if anything changed.

## Notes

- Supports international Amazon sites by matching `*.amazon.*` (e.g., `.com`, `.co.uk`, `.de`, `.co.jp`, etc.).
- The allow‑list is intentionally small. If you prefer to keep additional parameters, you can add them to the `ALLOWED_PARAMS` set inside the script.
- If Amazon changes their URL patterns, the canonicalization regex might need an update.

## Troubleshooting

- If a page appears to reload repeatedly, temporarily disable the script to check if the marketplace has introduced an edge‑case URL you can report.
- Conflicts with other Amazon userscripts are rare, but if you use others that also redirect or rewrite URLs, try adjusting their priorities or disabling one temporarily.

## Links

- Source: https://github.com/IceCuBear/AmazonURLCleaner
- Install/Update: https://raw.githubusercontent.com/IceCuBear/AmazonURLCleaner/refs/heads/main/AmazonURLCleaner.user.js
- Issues: https://github.com/IceCuBear/AmazonURLCleaner/issues

## License

Licensed under the GNU AGPLv3.

You are free to use, modify, and share this software under the terms of the AGPLv3. If you run a modified version as a network service, the AGPL requires that you make your modified source code available to users interacting with that service. Contributions and pull requests are welcome.
