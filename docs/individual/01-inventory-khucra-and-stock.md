# Inventory, khucra, and stock

## Purpose

Explain how feed stock is stored and moved (purchase in, sell out, farm issue/return).

## Three fields on each product

| Field | Meaning |
|-------|---------|
| `stockInSmallestUnit` | Total stock in grams (or ml / pieces) |
| `closedPackages` | Full sealed bags not yet opened |
| `openPackageRemaining` | Amount left in the currently open bag |

Example: two 50 kg bags → often 100,000 g total, `closedPackages = 2`, open = 0 until first khucra sale opens a bag.

## Khucra sale flow

1. Sell small amount (e.g. 250 g) from open bag if enough.
2. Else open one sealed bag, add full bag size to open remainder, then deduct sale.
3. Full bag sale deducts one full `basePackageSize` per unit sold.

Engine: `src/lib/inventory/khucra.ts` (unit tests in `khucra.test.ts`).

## Purchases add stock

Buying **N bags** increases closed packages and total grams by `N × basePackageSize` (see purchase API + `addStock`).

## Not batch-level

Multiple purchases **merge** into one stock pool. The app does **not** track which purchase batch is still on the shelf.

## Related UI (today vs planned)

| Location | Today | Planned |
|----------|-------|---------|
| Sell counter | Shows available stock, sealed bags, open bag | — |
| Products tab | Mostly total stock | Show sealed + open like sell counter |

## Related docs

- `03-purchases-tp-wallet-due.md`
- `04-sell-counter-and-units.md`
- `08-planned-purchase-edit-and-safe-delete.md`

Last updated: 2026-09-23 — aligns with main (inventory model stable)
