# Sell counter and sell units

## Flow

1. Load active products (`isActive: true`).
2. Choose unit chip (full bag, khucra sizes) or custom amount.
3. Enter price (last price loads for tracked farmer/customer when available).
4. Add to cart → complete sale → stock deducted.

## Unit chips (feed bags)

- Generated from bag size: small grams + 1 kg + 5 kg steps up to khucra max + **full bag** on counter.
- **Default selected unit:** **Full bag** (walk-in and tracked buyers).

## Full bag rules

Full bag sales may require tracked buyer or name+phone when rules apply (see sell validation).

## Last prices

Stored per product + unit size + buyer; loaded from `/api/sell/last-prices`.

## Rename / archive product

Renamed products sell normally (same internal id). Archived products (`isActive: false`) **do not** appear on counter.

## Related code

- `src/app/dashboard/sell/page.tsx`
- `src/components/sell/product-sell-card.tsx`
- `src/lib/inventory/sell-units.ts`

Last updated: 2026-09-23 — PR #78 full bag default
