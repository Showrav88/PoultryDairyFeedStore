# Feed Store — project documentation

| Document | Audience | Format |
|----------|----------|--------|
| [Executive summary](00-EXECUTIVE-SUMMARY.md) → `export/00-EXECUTIVE-SUMMARY.pdf` | Owners, new developers | **PDF (high level)** |
| [Documentation rules](DOCUMENTATION-RULES.md) | Everyone who edits docs | Markdown |
| Individual topics | Staff, devs, agents | **DOCX in `export/`** + Markdown in `individual/` |

## Individual topics (Markdown → DOCX)

1. [Inventory, khucra, stock](individual/01-inventory-khucra-and-stock.md)
2. [Products, pricing, price history](individual/02-products-pricing-and-price-history.md)
3. [Purchases, TP, wallet, supplier due](individual/03-purchases-tp-wallet-due.md)
4. [Sell counter and units](individual/04-sell-counter-and-units.md)
5. [Shop details and sidebar branding](individual/05-shop-details-and-branding.md)
6. [Deployment and maintenance page](individual/06-deployment-maintenance-and-ops.md)
7. [Product lifecycle: rename, archive, delete](individual/07-product-lifecycle-delete-rename-archived.md)
8. [Planned: purchase qty edit and safe delete](individual/08-planned-purchase-edit-and-safe-delete.md)
9. [User scenarios (EN / BN)](individual/09-user-scenarios-quick-reference.md)
10. [Database, VPS, pgAdmin](individual/10-database-vps-pgadmin.md)

## Regenerate exports

See [DOCUMENTATION-RULES.md](DOCUMENTATION-RULES.md).

```bash
python3 docs/scripts/build-all-docs.py
```
