# Repository Governance Rules (`taykuangshao/reno-cockpit`)

All AI coding assistants and contributors working in this **PUBLIC** GitHub Pages repository MUST follow these rules:

## 1. Strict Zero-Data / Zero-PII Policy
- **Why:** This repository is public on GitHub Pages; anything committed here is permanently visible in Git history.
- Never commit unit addresses, postal codes, personal names, partner initials, ID firm/designer names, Google Sheet/Drive IDs, Apps Script `/exec` URLs, tokens, or real renovation prices/quotes.
- Keep `DEMO_PAYLOAD` strictly generic (`Sample 4-Room Flat`, `Studio Demo`, `Partner A`, `Partner B`). All live project details flow client-side from the private Apps Script JSON bridge stored in `localStorage`.

## 2. Replace, Don't Accumulate (Zero-Build Static PWA)
- **Why:** GitHub Pages serves this app directly with zero build step; parallel `*_v2` or `.bak` files bloat the repo and cause stale-file confusion.
- Modify canonical files in place (`index.html`, `styles.css`, `app.js`, `apps_script/Code.gs`, `manifest.json`, `icon.svg`, `README.md`) — Git history is the backup.

## 3. Branch-First & Review Before Push
- **Why:** Pushing directly to `main` immediately publishes to the live PWA used on mobile during site walks; a broken script or layout regression breaks live access.
- Never commit or push directly to `main`. Create a descriptive branch (`feat/...`, `fix/...`, `chore/...`), verify syntax (`node --check app.js`) and desktop/mobile layout, and wait for explicit user approval before pushing or merging.

## 4. Mobile-First Layout & Interaction Invariants
Renovation Cockpit is used primarily on phones during showroom visits and site walks. Keep these invariants intact:
- **Hard cap of 6 primary tabs in `#mainTabs` (`grid-cols-6` with `min-w-0` + `truncate`):** A 7th tab wraps into a double-height bar or clips on `360px–390px` phones.
- **Clear the fixed bottom nav with Tailwind utility padding (`pb-24 md:pb-6`):** Tailwind CDN injects its stylesheet after `styles.css`, so relying solely on a custom class in `styles.css` gets overridden by `p-3.5` and hides bottom buttons behind the fixed bottom bar.
- **Never replace search `<input>` nodes on `oninput`:** Calling full `render()` while typing destroys the input and drops keyboard focus after 1 character. Always update only the filtered list container (`#researchList`, `#budgetLedger`).
- **Protect destructive or live-mutating taps:** Updating `Current Stage` must require confirmation so an accidental thumb tap on mobile never overwrites the live Sheet.
- **Keep modals keyboard-safe on mobile:** Modals must scroll internally (`max-h-[90dvh] overflow-y-auto`) and lock background body scroll while open.
- **Keep `overflow-x: clip` on `html, body` (never `hidden`):** Prevents horizontal overflow while preserving fixed bottom navigation on iOS Safari.
