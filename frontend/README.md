# RealCap — frontend

**Market cap is paper. Liquidity is real.**

For six Solana sectors, RealCap compares headline market cap ("paper") with the pool depth actually behind it ("real"). The core metric is:

```
backing_ratio = real_liquidity / paper_cap
```

This folder is the UI only. It reads one local snapshot and makes no API calls at runtime.

---

## Run it

Three commands:

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173/>.

Build and preview:

```bash
npm run build
npm run preview
```

Node 20+ is required. There are no runtime keys or environment variables.

---

## What works now

| Route | State |
| --- | --- |
| `/` | **Complete.** Gold halftone hero, pixel headline, CTAs to `/dashboard` and `/method`, overlapping four-stat strip, "the gap" line and compact sector chart preview. |
| `/dashboard` | **Complete.** Header, sample pill, three derived stat cards, sector backing chart, selected-sector token list, exit test, weekly note, token check, footer, loading/empty/error states. |
| `/token?address=…` | **Working.** Deep, thin, very-thin and "no liquidity found" outcomes. Reached from the dashboard token input or a sample chip. |
| `/sector/:id` | Resolves the sector and shows its four key numbers. The token table, four-week trend and no-pool list are **step 3**. |
| `/method` | **Complete.** Plain-language definitions for the question, sellable size, confidence, backed-by-liquidity, the universe and caveats. |

Dashboard interactions:

- Rows are links (keyboard focusable) to `/sector/:id`.
- The `Inside [sector]` select changes the token list **and** the exit test card.
- `Copy as X post` copies the generated weekly note and confirms with `Copied`.
- `Download share card` renders a 1200×675 PNG with the headline, sorted bar chart, snapshot date and sample tag.
- Every screen has a skeleton, an empty state and a friendly error with retry.

The 450 ms load delay is intentional so the skeleton is visible. Set `LATENCY_MS` to `0` in `src/data/api.js` to remove it.

---

## Where the dummy data lives

`src/data/snapshot.js` — one exported object. Every name, mint and number is fabricated.

The six sector headlines match the product brief exactly:

| Sector | Paper cap | Real liquidity | Backing | WoW | Sampled tokens | Low confidence |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| DeFi | $4.3B | $900M | 20.9% | -0.4 pts | 10 | no |
| RWA | $700M | $120M | 17.1% | +2.1 pts | 9 | yes |
| AI | $1.9B | $210M | 11.1% | +1.2 pts | 10 | no |
| DePIN | $1.2B | $90M | 7.5% | +0.3 pts | 10 | no |
| Memes | $8.4B | $620M | 7.4% | -0.8 pts | 10 | no |
| Gaming | $500M | $20M | 4.0% | -1.5 pts | 10 | no |

Token lists use obviously fake names (`DeFi Token A`, symbol `TKA`) and mock mints. In every sector the listed caps sum **exactly** to `paper_cap` and the listed liquidity sums **exactly** to `real_liquidity`, so the chart, stat cards, token list and sector preview cannot disagree. Each sector has one or two `no_pool_data: true` tokens.

Some tokens are deliberately thin (about $92k–$165k of liquidity) so the exit test has real failures and the token lookup can show a "Very thin" verdict.

### Token lookup samples

`src/data/api.js` exposes three fake addresses:

| Chip | Address | Verdict |
| --- | --- | --- |
| Deep | `MockDeepToken111111111111111111111111111111` | Deep (<1% slippage on $10k) |
| Thin | `MockThinToken111111111111111111111111111111` | Thin (1–5%) |
| Very thin | `MockVeryThinToken11111111111111111111111111` | Very thin (>5%) |

Any other address returns `null`, which renders the "No liquidity found" state — not an error.

---

## The data layer

Components never import the snapshot directly. They use:

- `src/data/api.js` → `getSnapshot()`, `getSector(id)`, `lookupToken(address)`
- `src/lib/useSnapshot.jsx` → loads the snapshot once and shares loading/error/retry state
- `src/lib/derive.js` → stat cards, weekly note, exit test, token verdicts

That boundary is the one-line swap point.

### Swap in the real `snapshot.json`

1. Put the pipeline output at `src/data/snapshot.json`.
2. In `src/data/api.js`, change the first line:

   ```js
   import snapshot from './snapshot.js'
   ```

   to:

   ```js
   import snapshot from './snapshot.json'
   ```

3. Keep the same shape. Vite imports JSON natively; no other code changes.

Set `is_placeholder` to `false` (or omit it) to hide the header pill, the footer caveat and the sample tag on the share card.

### Snapshot shape

```json
{
  "generated_at": "2026-12-01T00:00:00Z",
  "is_placeholder": true,
  "universe": {
    "tokens_per_sector": 40,
    "exclusions": ["stablecoins", "wrapped major assets"],
    "notes": "Circulating market cap. Solana pools only."
  },
  "sectors": [
    {
      "id": "defi",
      "name": "DeFi",
      "paper_cap": 4300000000,
      "real_liquidity": 900000000,
      "backing_ratio": 0.2093,
      "wow_change_pp": -0.4,
      "top3_share": 0.52,
      "token_count": 40,
      "low_confidence": false,
      "exit_test_pass_rate": 0.7,
      "history": [
        { "week": "2026-11-10", "backing_ratio": 0.212 },
        { "week": "2026-11-17", "backing_ratio": 0.21 },
        { "week": "2026-11-24", "backing_ratio": 0.213 },
        { "week": "2026-12-01", "backing_ratio": 0.209 }
      ],
      "tokens": [
        {
          "symbol": "TKA",
          "name": "DeFi Token A",
          "mint": "MockMintDeFiA1111111111111111111111111111",
          "market_cap": 1028560000,
          "liquidity": 403538943,
          "backing_ratio": 0.3923,
          "top_pool": "TKA / SOL (MockDEX)",
          "no_pool_data": false,
          "slippage_10k": 0.000025,
          "exit_value_10k": 10000
        }
      ]
    }
  ],
  "errors": []
}
```

Units and rules:

- **Ratios and shares are fractions.** `0.209` renders as `20.9%`; `20.9` would render as `2090%`.
- `wow_change_pp` is in **percentage points**, not a fraction.
- `exit_test_pass_rate` is a fraction (`0.7` = 70%).
- `slippage_10k` is a fraction (`0.045` = 4.5%) and may be `null` for no-pool tokens.
- `exit_value_10k` is USD.
- `low_confidence` should be `true` for sectors with fewer than 10 sampled tokens.
- `history` is used by the step-3 trend chart.
- `errors` is reserved for pipeline diagnostics; the dashboard does not render it yet.

Metric logic lives in `src/lib/derive.js`:

- **Most / least backed** — highest and lowest `backing_ratio`.
- **Biggest gap** — largest `paper_cap - real_liquidity`.
- **Exit test** — share of sampled tokens with `slippage_10k <= 0.05`; no-pool tokens fail.
- **Weekly note** — template composed from most/least backed, the dollar gap, the largest positive `wow_change_pp` and a low-confidence caveat. No LLM.
- **Slippage estimate** — `10000 / (liquidity / 2 + 10000)`.

---

## Structure

```
src/
  data/
    snapshot.js        dummy snapshot (swap for snapshot.json)
    api.js             the only data access layer + mock token lookup
  lib/
    useSnapshot.jsx    loads once, exposes loading/error/retry
    derive.js          stats, weekly note, exit test, verdicts
    format.js          compact money, percent, points, slippage
    shareCard.js       canvas PNG export
    clipboard.js       clipboard with a textarea fallback
  pages/
    Landing.jsx        paper hero + stats + the gap + chart preview
    Dashboard.jsx      step 2 screen
    TokenPage.jsx      token check result
    SectorDetail.jsx   step 3 (currently four numbers + preview)
    Method.jsx         method definitions
    NotFound.jsx
  components/
    AppHeader, Layout, SiteFooter, SamplePill
    ArtBackground      halftone backdrop
    LandingPreview     compact chart preview
    StatCard, BackingChart, LowConfidence
    InsideSector, ExitTestCard, WeeklyNote, TokenCheck
    Skeletons, StateCard
```

---

## Design notes

- Paper theme from the original landing: cream `#F4ECDA`, cards `#FDFAF1`, border `#E3D8C1`, ink `#14205A`, muted `#5A6182`, royal blue `#1B2AD6`, gold `#F6D26B`, 16 px card radius.
- The body carries a faint blue dot grid. The landing uses the halftone temple art as a full-bleed background from under the navbar to the end of the page, with a gold-to-cream scrim so the hero copy stays readable while the temple stays visible on the right.
- The dashboard uses the halftone tower as a fixed full-viewport background, fading into cream behind the data cards for a premium, quiet data-room feel.
- Inter carries all data and body copy; `Silkscreen` is reserved for the landing headline.
- Every change shows an arrow **and** a signed number, so color is never the only signal.
- Cards wrap on tablet and go single-column on phone. The page body never scrolls horizontally.
- Focus-visible outlines, a skip link, labelled inputs and descriptive row labels are in place.
- The only external requests are the Google Fonts stylesheets for Inter and Silkscreen. All data is local.

---

## Step status

- **Step 1 — done.** Vite + React Router setup, dummy data, API boundary, loading/error/empty states.
- **Step 2 — done.** `/dashboard` complete.
- **Step 3 — pending.** Sector detail token table, four-week trend line, no-liquidity list. `/token` is already functional.
- **Step 4 — mostly done.** Landing page and full method page are complete; final polish pending. Copy-as-X and the PNG share card already work.

---

Data: CoinGecko (sample values are synthetic). Not investment advice.
