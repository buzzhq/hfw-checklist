# Horizon Forbidden West – Upgrade Tracker

Static, mobile-first checklist + guide (no build step). Live: https://buzzhq.github.io/hfw-checklist/

- `index.html` – checklist (per weapon/outfit levels, shared materials, where-to-go view)
- `guide.html` – collectibles, hunting, animals, merchants, loadouts, sources
- `data.js` / `way.js` – generated data (Game8 primary; Gamer Guides, VULKK, GameFAQs, Neoseeker, VGKAMI cross-checks)
- `defaults.json` – optional ownership defaults (`owned`, `level` keyed by item id). Intentionally empty.

Ticks, owned flags and levels are stored in the browser (localStorage key `hfw.v1`). Unofficial fan project; anything marked "verify in game" could not be confirmed from two sources.
