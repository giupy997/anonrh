# anons — relaunch checklist

The rebrand (unknown0 → anons) is done in this repo. These are the steps to take
it live, in order. The old unknown0 deployment keeps running untouched until the
switch-over — the live fleet (10 VPN nodes + central API) is shared.

## 1. Deploy the site
- Netlify → **Add new site → Import from Git** → `giupy997/anonrh` (build config is in `netlify.toml`).
- Environment variables (Site settings → Environment):
  - `NEXT_PUBLIC_API_URL=https://api.unknown0.net` — the LIVE central API. It keeps
    serving under the old domain until the anons domain/infra migration (step 6).
  - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=<reown project id>`
- Deploy. NOTE: env vars are baked at build time → any env change needs a
  **clear-cache redeploy**.

## 2. Allow the new origin on the API (CORS)
On the central VPS (`144.91.104.144`):
```
# append the new Netlify origin (and later the real domain) to CORS_ORIGIN in
# /opt/unknown0/api/.env  (comma-separated), then:
systemctl restart unknown0-api
```
Without this, wallet sign-in from the new site fails with "Failed to fetch".
(The live fleet still runs under the old `unknown0-*` service names — that is fine;
the renamed `anons-*` services in `infra/` are for future fresh installs.)

## 3. Launch $anons (NOXA — name "anonymous", ticker "anons")
After launch, wire the CA everywhere:
- `web/components/Socials.tsx` → `CONTRACT='0x…'` (CA button + Dexscreener reappear)
- Central VPS `/opt/unknown0/api/.env` → `TOKEN_ADDRESS=0x…` + decide
  `MIN_TOKEN_BALANCE` + `DEV_BYPASS_TOKEN_GATE=false` → restart. The gate then
  checks $anons (until then it still checks the legacy $UNK0 CA).
- Liquidity pool (Uniswap v3): `web/lib/swap.ts` → `ANONS.address`,
  `POOL_ANONS_WETH`, verify the fee tier, then `SWAP_LIVE=true`. Same addresses in
  `browser/src/swap/config.js`. `/swap` goes live automatically.
- `browser/src/ui/newtab.html` → dexscreener link.

## 4. X account
Rebrand `@unk0vpn` (or create the new handle) → update `TWITTER` in
`web/components/Socials.tsx` + the link in `browser/src/ui/newtab.html`.

## 5. Browser release
- `browser/package.json` → bump to `0.2.0` (name/productName/appId already anons;
  the new hooded icon is already in `browser/build/icon.png`).
- Re-enable CI first: the installer workflow lives at `infra/ci/build-browser.yml`
  (parked there because the first push was made with a token missing the
  `workflow` scope). Run `gh auth refresh -h github.com -s workflow`, then
  `git mv infra/ci/build-browser.yml .github/workflows/` + push.
- Build installers (CI on tag, or locally), publish a Release on
  `giupy997/anonrh`, then update the `DOWNLOAD_*` URLs in the VPS `.env` + restart.

## 6. Domain (when bought)
- Add the domain on Netlify (site + DNS).
- Point `api.<domain>` + `search.<domain>` A-records at `144.91.104.144`, add the
  Caddy vhosts on the VPS (same pattern as the unknown0.net ones), extend
  `CORS_ORIGIN`, switch `NEXT_PUBLIC_API_URL`, clear-cache redeploy.
- Re-add the `*.netlify.app → domain` forced redirect in `netlify.toml`.

## Current state (what this repo ships)
- Full rebrand: code, UI, browser, infra scripts, README.
- New brand: hooded-figure logo (`web/public/brand/logo.svg`), official pack
  backgrounds (`brand/bg/`) + icons (`brand/icons/`), og image.
- Narrative: "the private layer of Robinhood Chain".
- Pre-launch state: CA button shows "soon", Dexscreener hidden, `/swap` shows the
  launch placeholder (`SWAP_LIVE=false`).
- Live endpoints intentionally still on unknown0.net + the fleet's shared proxy
  credentials — do NOT rename those until the infra migration.
