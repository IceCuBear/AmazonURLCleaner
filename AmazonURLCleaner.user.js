// ==UserScript==
// @name         Amazon URL Cleaner
// @namespace    https://github.com/IceCuBear/AmazonURLCleaner
// @author       IceCuBear
// @license      GNU AGPLv3
// @version      2025.12.11.1
// @description  Cleans Amazon product URLs by keeping only essential parts and preserving query params when relevant
// @downloadURL  https://raw.githubusercontent.com/IceCuBear/AmazonURLCleaner/refs/heads/main/AmazonURLCleaner.user.js
// @updateURL    https://raw.githubusercontent.com/IceCuBear/AmazonURLCleaner/refs/heads/main/AmazonURLCleaner.user.js
// @homepageURL  https://github.com/IceCuBear/AmazonURLCleaner
// @supportURL   https://github.com/IceCuBear/AmazonURLCleaner/issues
// @source       https://github.com/IceCuBear/AmazonURLCleaner
// @icon         https://www.amazon.com/favicon.ico
// @icon64       https://www.amazon.com/favicon.ico
// @run-at       document-start
// @match        https://www.amazon.*/*
// @grant        none
// @noframes
// ==/UserScript==


(() => {
    'use strict';

    const url = new URL(window.location.href);

    // Quick exit for non-product URLs
    if (!url.pathname.includes('/dp/')) return;

    // Example patterns Amazon may use:
    // /gp/product/B07XJ8C8F5
    // /Some-Title/dp/B07XJ8C8F5
    // /en/Some-Title/dp/B07XJ8C8F5
    // /dp/B07XJ8C8F5/
    const cleanPath = url.pathname.replace(
        /^(?:\/[a-z]{2}(?:-[A-Z]{2})?)?(?:\/[^/]+)*\/dp\/([A-Z0-9]{10}).*$/i,
        '/dp/$1'
    );

    // Optional: keep only useful query params
    const allowedParams = new Set([
        'th', // variation selector
        'psc', // product sub-choice
        'language', // locale preferences
    ]);

    const cleanParams = new URLSearchParams();
    for (const [key, value] of url.searchParams.entries()) {
        if (allowedParams.has(key)) {
            cleanParams.set(key, value);
        }
    }

    const newUrl =
        `${url.origin}${cleanPath}` +
        (cleanParams.toString() ? `?${cleanParams.toString()}` : '');

    if (newUrl !== url.href) {
        window.location.replace(newUrl);
    }
})();