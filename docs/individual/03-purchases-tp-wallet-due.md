# Purchases, TP pricing, wallet, and supplier due

## Workflow

1. Create product (defaults for cost/TP).
2. Add supplier.
3. **New purchase**: qty = number of **bags/packages** per line.
4. Stock and weighted **avg cost per gram** update on save.

## Pricing models

| Model | When |
|-------|------|
| **LEGACY** | Cost only; payable = book cost |
| **DUAL** | Cost + **TP** per bag; supplier **payable** uses TP total when TP > 0 |

Rule: TP per unit must be ≥ cost per unit when TP is used.

## Wallet behavior (important)

| Action | Wallet balance |
|--------|----------------|
| User pays supplier cash on purchase (`paidAmount`) | **Decreases** by paid amount (`PURCHASE_EXPENSE`) |
| Remaining supplier payable (`dueAmount`) | Recorded as **PAYABLE** transaction; not always cash out |

Do not assume full TP total left the wallet unless it was paid.

## Due and status

Purchase status: DUE / PARTIAL / PAID based on payable (TP or cost) vs `paidAmount`.

## Edit purchase quantity

**Not implemented yet.** Planned: decrease with stock guard; increase with due/wallet/audit alignment. See `08-planned-purchase-edit-and-safe-delete.md`.

## Related code

- `src/app/api/purchases/route.ts`
- `src/app/api/purchases/[id]/route.ts`
- `src/lib/pricing/tp-pricing.ts`

Last updated: 2026-09-23 — DUAL TP on main; purchase edit planned
