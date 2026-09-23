# Products, pricing, and price history

## Product identity

| Field | Role |
|-------|------|
| Internal `id` | Links purchases, sales, stock |
| `productId` (SKU) | Human code e.g. `LayerFeed-000001` — **fixed after create** |
| `name` | Display name — **editable**; does not create a new product |

Renaming keeps the same stock, history, and last prices. Old screens may show the **current** name when viewing old sales.

## Three reference prices (Products tab)

1. **Reference sell price** — suggestion only; cashier enters price on sell counter.
2. **Default cost** — pre-fills purchase cost per bag/package.
3. **Default TP** — pre-fills supplier TP per bag (dual pricing).

## Price history (gold-rate style)

- Table: `ProductPriceHistory`
- New row when **any** of the three prices changes (create or update).
- UI: expandable panel on each product card on Products tab.
- API: `GET /api/products/[id]/price-history`

## Purchases auto-fill

When opening a new purchase line or changing product, cost and TP pre-fill from product defaults; products list refreshes when the purchase form opens.

## Delete today

Soft delete: `isActive = false`. Product hidden from catalogue and sell counter; **stock remains in database** until sold or adjusted (see doc 07 and 08).

Last updated: 2026-09-23 — PR #74 price history; purchase auto-fill
