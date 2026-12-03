# Backend — not built yet

This folder is reserved for the data pipeline that turns CoinGecko and Solana pool data into the snapshot the frontend renders.

**Status: stage 0 — placeholder.** There is no code here yet. The frontend ships with a synthetic snapshot (`frontend/src/data/snapshot.js`) so the interface can be built and reviewed independently.

## What this will do

1. Fetch the Solana token universe from CoinGecko (categories, market caps, platform addresses).
2. Map each token to one primary sector so nothing is double-counted.
3. Batch-query on-chain Solana pool reserves for those tokens.
4. Aggregate token-side liquidity per sector and compute backing ratios, the exit test, and week-over-week changes.
5. Write `snapshot.json` in the schema documented in [`../frontend/README.md`](../frontend/README.md), with `is_placeholder` set to `false` (or omitted).

## Constraints already known

- **No API key required.** The CoinGecko Demo API works keyless; if `COINGECKO_API_KEY` is present it should be sent as the `x-cg-demo-api-key` header instead of being required.
- Base URL: `https://api.coingecko.com/api/v3`.
- On-chain token lookup accepts up to **30 addresses per request**, so the universe must be chunked.
- `total_reserve_in_usd` from the on-chain token endpoint includes both sides of a pool; the pipeline must not count the quote side as if it were sellable token depth.
- Rate limits are real. Cache raw responses locally so a rerun does not re-fetch everything.

## Output contract

The frontend reads through one module: `frontend/src/data/api.js`. Today that module imports `snapshot.js`; the swap to JSON is a one-line change documented in the frontend README.

The pipeline should write `frontend/src/data/snapshot.json` with:

- `generated_at` (UTC ISO string), `is_placeholder: false`, `universe`, `sectors`, `errors`.
- Per sector: `paper_cap`, `real_liquidity`, `backing_ratio` (fraction), `wow_change_pp` (percentage points), `top3_share`, `token_count`, `low_confidence`, `exit_test_pass_rate` (fraction), `history` (four weekly points), and `tokens`.
- Per token: `symbol`, `name`, `mint`, `market_cap`, `liquidity`, `backing_ratio`, `top_pool`, `no_pool_data`, `slippage_10k` (fraction or null), `exit_value_10k` (USD).

The weekly note is **not** stored in the snapshot. The frontend derives it from the sector data (most/least backed, biggest dollar gap, biggest positive weekly mover), so the prose and the chart cannot drift apart.

Ratios must be fractions: `0.209`, not `20.9`. `wow_change_pp` is the exception — it is already in percentage points.

## Not in scope

- No web server, no database, no auth. A script that writes a snapshot is enough.
- No client-side API calls: the frontend must keep working from a static file for the hackathon demo.

Stage 1 (the actual fetcher + aggregator) comes next.
