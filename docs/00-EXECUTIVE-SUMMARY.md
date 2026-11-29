# Feed Store — Executive Summary

**Last updated:** 2026-09-23  
**Repository:** Poultry & Dairy Feed Store SaaS (Next.js + Prisma + PostgreSQL)

---

## What this app is

Multi-tenant feed shop system for Bangladesh: **products**, **purchases** (stock in), **sell counter** (khucra + full bag), **wallet**, **suppliers**, **farmers/customers**, **analytics**, **Bangla/English**.

---

## What is working today (shipped)

| Area | Summary |
|------|---------|
| **Inventory** | Three-field stock (total grams, sealed bags, open bag). Khucra engine in `src/lib/inventory/khucra.ts`. |
| **Products** | Catalogue, SKU (`productId`), defaults for cost/TP/sell reference, feed khucra presets from bag size. |
| **Price history** | Three rates (sell, default cost, default TP) per product; history on Products tab; purchase auto-fill from defaults. |
| **Purchases** | Multi-line, DUAL TP pricing, wallet on paid amount, supplier due (PAYABLE), stock + avg cost update. |
| **Sell counter** | Unit chips, cart, full bag default selection, last prices for tracked buyers. |
| **Shop details** | Tab to edit name, phone, shop number; email read-only; sidebar shows Feed Store branding + shop name below. |
| **Deploy / UX** | Maintenance page only during deploy flag; health `appReady`; stale deploy cleanup; SW unregister on load. |
| **Auth & tenancy** | JWT session per shop; all data scoped by `shopId`. |

---

## Planned next (agreed design — not all built yet)

| Item | Intent |
|------|--------|
| **Block product archive when stock > 0** | User must sell or fix purchases first. |
| **Edit purchase line quantity** | Decrease only if stock allows; increase adjusts due, paid, wallet, avg cost, audit. |
| **Product cards** | Show sealed bags + open bag like sell counter. |
| **No batch supplier return** | Stock is one pool; fixes go through purchase edit, not per-batch return. |

Detail: `docs/individual/08-planned-purchase-edit-and-safe-delete.md`.

---

## Explicitly skipped or deferred

| Item | Reason |
|------|--------|
| **Per-batch purchase return to supplier** | No batch-level stock; would need new data model. |
| **Retire product + automatic TP wallet credit on delete** | Replaced by simpler purchase-edit + archive-when-zero plan. |
| **Change login email in Shop Details** | Email is login; read-only in UI. |
| **Sell counter removing 100g–500g chips (PR #77)** | Closed; user only wanted full-bag default (PR #78). |
| **PWA / offline service worker** | No SW in app; maintenance fix unregisters stray browser SW only. |

---

## Critical business rules (short)

1. **Delete product** = archive (`isActive: false`); row and stock fields remain until cleared.
2. **Rename product** = same SKU and same stock; only display name changes.
3. **SKU (`productId`)** does not change after create.
4. **Wallet** decreases on purchase **paid** amount; unpaid part is **supplier due**, not always cash.
5. **Sell** deducts stock via khucra rules; **purchase** adds sealed bags.

---

## Where to read more

| Need | Document |
|------|----------|
| Stock math | `individual/01-inventory-khucra-and-stock.md` |
| Price history & purchases auto-fill | `individual/02-products-pricing-and-price-history.md` |
| TP & wallet | `individual/03-purchases-tp-wallet-due.md` |
| Sell counter | `individual/04-sell-counter-and-units.md` |
| Shop tab | `individual/05-shop-details-and-branding.md` |
| VPS / maintenance | `individual/06-deployment-maintenance-and-ops.md` |
| Delete / rename | `individual/07-product-lifecycle-delete-rename-archived.md` |
| Future purchase edit | `individual/08-planned-purchase-edit-and-safe-delete.md` |
| Staff scenarios | `individual/09-user-scenarios-quick-reference.md` |
| pgAdmin | `individual/10-database-vps-pgadmin.md` |
| How to update docs | `DOCUMENTATION-RULES.md` |
| VPS install | `DEPLOYMENT.md` (repo root) |

---

## Document maintenance rule (one line)

**Any behavior change on `main` → update the matching `individual/*.md` + this summary → run `python3 docs/scripts/build-all-docs.py` → commit Markdown and exports together.**
