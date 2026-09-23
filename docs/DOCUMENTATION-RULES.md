# Documentation rules (Feed Store)

These rules apply to everything under `docs/`. Follow them whenever the product or deployment behavior changes.

## Purpose

- **Individual DOCX files** (`docs/export/*.docx`) — detailed workflows for staff, developers, and future agents.
- **Executive PDF** (`docs/export/00-EXECUTIVE-SUMMARY.pdf`) — one short overview: what works today, what is planned, what we skipped, and where to read more.

Markdown in `docs/individual/` is the **source of truth**. DOCX and PDF are **exports** — regenerate them after editing Markdown.

## When to update

| Event | What to update |
|--------|----------------|
| New feature merged to `main` | Relevant `docs/individual/*.md`, then `00-EXECUTIVE-SUMMARY.md`, then run build script |
| Purchase / wallet / TP behavior change | `03-purchases-tp-wallet-due.md`, executive summary |
| Sell counter or stock logic change | `01-inventory-khucra-and-stock.md`, `04-sell-counter-and-units.md` |
| Product delete / archive / purchase edit (when built) | `07-*`, `08-*`, executive summary — move items from Planned → Working |
| Deploy / maintenance / nginx change | `06-deployment-maintenance-and-ops.md` |
| New user-facing scenario | `09-user-scenarios-quick-reference.md` (+ EN/BN strings in `src/lib/i18n/messages.ts`) |
| VPS / DB connection steps change | `10-database-vps-pgadmin.md`, `DEPLOYMENT.md` |

## Update checklist (every meaningful PR)

1. Edit the **individual** Markdown file(s) for that area.
2. Update **`docs/00-EXECUTIVE-SUMMARY.md`** (Working / Planned / Skipped sections and “Last updated” date).
3. Run: `python3 docs/scripts/build-all-docs.py` (requires `python-docx`; PDF needs `npx md-to-pdf`).
4. Commit **Markdown + export** together in the same PR when possible.
5. Do **not** edit DOCX/PDF by hand in Word — always change Markdown and rebuild.

## Version line

Each individual doc must end with:

```text
Last updated: YYYY-MM-DD — aligns with git main (or PR #NN)
```

Executive summary must list **Last updated** at the top.

## Language

- Workflow docs: **English** primary; user-facing copy also summarized in **Bengali** in `09-user-scenarios-quick-reference.md` where it helps counter staff.
- i18n strings live in code (`messages.ts`); docs reference keys, not duplicate every string.

## Ownership

| Area | Primary doc |
|------|-------------|
| Stock / khucra | `01-inventory-khucra-and-stock.md` |
| Products & price history | `02-products-pricing-and-price-history.md` |
| Purchases, TP, wallet | `03-purchases-tp-wallet-due.md` |
| Sell counter | `04-sell-counter-and-units.md` |
| Shop profile | `05-shop-details-and-branding.md` |
| Deploy & maintenance | `06-deployment-maintenance-and-ops.md` |
| Delete / rename / archive | `07-product-lifecycle-delete-rename-archived.md` |
| Planned purchase edit | `08-planned-purchase-edit-and-safe-delete.md` |
| Scenarios | `09-user-scenarios-quick-reference.md` |
| Database / VPS | `10-database-vps-pgadmin.md` |

## Build commands

```bash
# From repo root
python3 docs/scripts/build-all-docs.py

# PDF only (Node; from repo root, after npm install)
npx md-to-pdf docs/00-EXECUTIVE-SUMMARY.md
mv docs/00-EXECUTIVE-SUMMARY.pdf docs/export/
```

Optional: install Pandoc for higher-fidelity DOCX: `pandoc docs/individual/01-....md -o docs/export/01-....docx`
