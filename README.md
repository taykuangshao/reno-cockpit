# Renovation Cockpit

A clean, **zero-PII**, mobile-first static PWA for managing a home renovation project — backed live by your private **Renovation Master Trix** Google Sheet and **Design & 3D** Google Drive folder via a token-authenticated Apps Script bridge.

## 6 Views
1. **Home:** 6-step Renovation Stage Progress Bar (with kickoff countdown), two-person `Our To-Dos` (owner filter pills + checkboxes), `Chase ID` (with `Waiting Xd` badges, 1-tap `Copy WhatsApp`, and `Chased Today`), `Upcoming Milestones`, and honest `Budget Burn` bar.
2. **Schedule:** Milestones, trade handoff gates, and vendor/appliance deliveries synced from your Sheet's `Schedule` tab (with automatic fallback preview from Budget & Specs).
3. **Design & 3D:** Split-screen studio — Drive-synced `Floor Plan` / `3D Renders` / `Site Photos` previewer on the left + Room-by-Room Decision Cards with owner-tagged discussion notes on the right.
4. **Research (Specs):** Searchable spec & appliance cards highlighting cutout dimensions, power/plumbing requirements, delivery/warranty info, and direct links to Drive guides/manuals.
5. **Budget:** KPI summary cards separating Signed Due from Pending VO credits, Pending Open-Item Exposure banner, Category Spend bars, ID Contract Payment Tranches, Payer totals, and filterable ledger with 1-tap receipt links.
6. **Vault:** 1-tap Drive launchpad populated dynamically from your Sheet's `Config & Links` tab.

## 60-Second Live Pairing Setup
1. Open your **Renovation Master Trix** Google Sheet → `Extensions` → `Apps Script`.
2. Paste the contents of [`apps_script/Code.gs`](apps_script/Code.gs) and save.
3. Run `initSecretToken()` once (approve Sheet + Drive read permissions) and copy the 64-char token from **Execution Log**.
4. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the `/exec` URL.
5. Open your GitHub Pages URL → tap `⚙️` → paste the `/exec` URL and Secret Token → **Save & Connect**.
6. Tap **📲 Copy 1-Tap Partner Link** to pair your partner's phone in one tap.

## Privacy
No personal data, addresses, Sheet/Drive IDs, or financial figures are stored in this repository. All live data is fetched client-side in your browser using your private token stored in `localStorage`.
