// ==UserScript==
// @name         Amazon URL Cleaner
// @namespace    https://github.com/IceCuBear/AmazonURLCleaner
// @author       IceCuBear
// @license      GNU AGPLv3
// @version      2025.12.11.2
// @description  Clean Amazon product URLs by keeping only the canonical /dp/ASIN path and a tiny allow‑list of useful parameters.
// @downloadURL  https://raw.githubusercontent.com/IceCuBear/AmazonURLCleaner/refs/heads/main/AmazonURLCleaner.user.js
// @updateURL    https://raw.githubusercontent.com/IceCuBear/AmazonURLCleaner/refs/heads/main/AmazonURLCleaner.user.js
// @homepageURL  https://github.com/IceCuBear/AmazonURLCleaner
// @supportURL   https://github.com/IceCuBear/AmazonURLCleaner/issues
// @source       https://github.com/IceCuBear/AmazonURLCleaner
// @icon         https://www.amazon.com/favicon.ico
// @icon64       https://www.amazon.com/favicon.ico
// @run-at       document-start
// @match        https://*.amazon.*/*
// @match        http://*.amazon.*/*
// @grant        none
// @noframes
// ==/UserScript==


(() => {
    'use strict';

    ////////////////////////////////////////////////////////////////////////////
    // 1) Constants & Helpers
    //    - Centralize regex and parameter allow‑list
    ////////////////////////////////////////////////////////////////////////////

    // Matches many Amazon product URL shapes and extracts the ASIN
    // Examples the regex normalizes to /dp/ASIN:
    //   /gp/product/B07XJ8C8F5
    //   /Some-Title/dp/B07XJ8C8F5
    //   /en/Some-Title/dp/B07XJ8C8F5
    //   /dp/B07XJ8C8F5/
    //   /-/dp/B07XJ8C8F5/ref=something
    const RE_CANONICALIZE = /^(?:\/[a-z]{2}(?:-[A-Z]{2})?)?(?:\/[^/]+)*\/dp\/([A-Z0-9]{10}).*$/i;

    // Keep only a tiny set of useful parameters. Everything else
    // (ref, tag, pf_rd_*, _encoding, linkCode, creative, etc.) is dropped.
    const ALLOWED_PARAMS = new Set([
        'th',       // variation selector (e.g., color/size swatch)
        'psc',      // product sub-choice
        'language', // locale preference
    ]);

    /**
     * Build a new URLSearchParams with only allowed keys preserved.
     */
    function filterParams(params) {
        const out = new URLSearchParams();
        for (const [k, v] of params.entries()) {
            if (ALLOWED_PARAMS.has(k)) out.set(k, v);
        }
        return out;
    }

    ////////////////////////////////////////////////////////////////////////////
    // 2) Main
    //    - Detect product pages, normalize path, rebuild clean URL, redirect
    ////////////////////////////////////////////////////////////////////////////

    const url = new URL(window.location.href);

    // Early out for common non‑product sections to avoid needless work.
    // Still allow cases where a later segment contains /dp/.
    if (!/\b\/dp\//i.test(url.pathname)) return;

    // Compute canonical product path (/dp/ASIN)
    const cleanPath = url.pathname.replace(RE_CANONICALIZE, '/dp/$1');

    // Preserve only allowed query parameters
    const kept = filterParams(url.searchParams);
    const query = kept.toString();

    // Preserve hash as‑is (harmless and can be user‑meaningful)
    const hash = url.hash || '';

    const newUrl = `${url.origin}${cleanPath}${query ? `?${query}` : ''}${hash}`;

    if (newUrl !== url.href) {
        // Use replace() so the tracking URL isn’t kept in the back history
        window.location.replace(newUrl);
    }
})();