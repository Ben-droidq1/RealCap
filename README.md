# RealCap

**How much of each Solana sector's market cap is actually backed by real pool liquidity?**

A CoinGecko × Solana hackathon data story. Market cap is a paper claim; a liquidity pool is what you can actually trade against. RealCap puts the two side by side, sector by sector.

```
paper-vs-real/
├── frontend/   React + Vite + React Router — reads one local snapshot, no API key
└── backend/    data pipeline — placeholder, stage 1 not built yet
```

## Run the app

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173/>. The app renders from `frontend/src/data/snapshot.js`; every figure is a clearly labelled synthetic sample so the interface could be built before the pipeline.

## Status

- **Frontend — paper theme + landing done.** Routed cream/blue/gold interface with the original halftone landing hero, derived stat cards, sector backing chart, selected-sector token list, exit test, template weekly note, copy-as-X, PNG share card, token check, loading/empty/error states, responsive down to 360 px.
- **Next — step 3.** Sector detail table/trend/no-pool list. `/token` is already functional.
- **Backend — not started.** See [`backend/README.md`](backend/README.md) for the intended pipeline and the known API constraints.
- **Data — sample.** `is_placeholder: true` shows the header pill, footer caveat and share-card tag. They disappear when the pipeline writes a real snapshot.

## Docs

- [`frontend/README.md`](frontend/README.md) — commands, dummy data, schema, metric definitions, and the exact one-line swap to `snapshot.json`.
- [`backend/README.md`](backend/README.md) — scope for the pipeline that will replace the sample snapshot.

Data: CoinGecko. Not investment advice.
