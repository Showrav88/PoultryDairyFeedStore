# Planned: purchase quantity edit and safe product archive

**Status: DESIGN APPROVED — NOT YET IMPLEMENTED IN CODE**

This document is the target workflow agreed with the shop owner. Implement in a future PR; then move summary to executive PDF “Working” and update doc 07.

## Problem

- Mistyped purchase qty needs correction.
- Product archive should not hide leftover stock silently.
- Batch-level supplier return is **out of scope** (stock is one pool).

## Purchase line qty edit

### Decrease quantity

- Allowed only if product **still has enough stock** after adjustment (cannot remove bags already sold or issued to farms).
- Recompute: product stock, closed/open bags, **avg cost** if needed.
- Adjust purchase line totals (cost, TP).
- Adjust **supplier due** and record **wallet** if payment/refund applies.
- Write **audit log** + note on purchase.

### Increase quantity

- Allowed.
- Treat delta like extra purchase on that line:
  - Add stock.
  - Increase book cost / TP totals.
  - Increase **due** by unpaid portion; decrease **wallet** only if user enters **extra paid now**.

### History

Every edit must appear in History (audit) with before/after qty and amounts.

## Safe product archive

1. User must get **total stock to zero** (sell on counter and/or decrease purchase qty).
2. API **rejects** archive if `stockInSmallestUnit > 0` or sealed/open bags > 0.
3. Soft delete (`isActive = false`) only when stock is zero.
4. Bilingual confirmation on archive action.

## Product tab UI (planned)

Each product card shows (same as sell counter):

- Sealed bags count
- Open bag remaining
- Total available stock

## Explicitly not in this phase

- Per-batch return to supplier
- Retire-with-write-off wallet credit on delete
- Hard delete product rows from database

## Implementation checklist (for developers)

- [ ] PATCH purchase item qty + transaction for stock/wallet/due/avg cost
- [ ] DELETE product guard on stock
- [ ] Products UI stock breakdown
- [ ] i18n EN + BN strings for block/confirm
- [ ] Update executive summary and doc 07 when done

Last updated: 2026-09-23 — planned only
