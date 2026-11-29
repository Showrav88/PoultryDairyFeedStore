# Product lifecycle: rename, archive, delete

## “Delete” in the app today

- API sets **`isActive = false`** (soft delete / archive).
- Product **row stays** in database with **stock unchanged**.
- Hidden from Products list and Sell Counter (API filters `isActive: true`).
- Purchase and sale **history remain** linked by internal product id.

## Stock after archive

If user bought stock then archived:

- Stock numbers **still exist** in DB.
- User **cannot sell** from counter until product is active again (no UI reactivate yet).
- Analytics inventory uses active products only.

## Rename

- Change **name** only → same SKU, same stock, sell/purchase as normal.
- For a **different physical product**, create a **new** product (new SKU).

## Delete rules (today vs planned)

| Rule | Today | Planned |
|------|-------|---------|
| Stock > 0 | Archive allowed (unsafe) | **Block** archive |
| Stock = 0 | Archive allowed | Archive with EN/BN confirm |
| Clear stock | Sell on counter | Also **edit purchase qty** down |

## Supplier “return all qty before delete”

No separate return document. Planned approach: **reduce purchase lines** until stock is zero, then archive. See doc 08.

## Messages (planned EN)

- Block: *Cannot archive — {bags} / {kg} still in stock. Sell or adjust purchases first.*
- OK: *Archive product? History kept; removed from Sell Counter.*

Last updated: 2026-09-23 — behavior on main; block-when-stock planned
