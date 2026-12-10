// Genki Study Tools — small helpers shared by every page.
'use strict';

const Site = {
    /** Read a JSON value from localStorage, falling back on any error. */
    load(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    },

    /** Save a JSON value to localStorage (silently ignores private-mode errors). */
    save(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch { /* storage unavailable */ }
    },

    /** Fisher–Yates shuffle; returns a new array. */
    shuffle(items) {
        const a = items.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    },
};
