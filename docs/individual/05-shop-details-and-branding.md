# Shop details and sidebar branding

## Shop Details tab

Path: **Dashboard → Shop Details** (`/dashboard/shop`).

| Field | Editable |
|-------|----------|
| Shop name | Yes |
| Shop number | Yes (must be unique) |
| Phone | Yes |
| Email | **No** (used for login) |

API: `GET` / `PATCH /api/shop` — audit log on update; session refreshed if shop name changes.

## Sidebar branding

| Line | Content |
|------|---------|
| Title | 🐔 **Feed Store** (app name, not shop name) |
| Subtitle | Poultry & Dairy Feed Management |
| Below | **Your shop name** (from profile) |

## Registration

New shops still register with email, password, shop name, shop number, phone.

Last updated: 2026-09-23 — PR #75–#76 shop details fixes
