# Deployment, maintenance page, and health

## Production layout (Hostinger)

- App: `/var/www/NEWPROJECT`, internal port **5001**, nginx **8081**
- PostgreSQL local `127.0.0.1:5432`, database/user `newproject`
- Auto-deploy: GitHub Actions webhook + optional cron every 5 minutes

See **DEPLOYMENT.md** at repo root for full VPS setup.

## Maintenance page

File: `public/maintenance.html`

- Shown on nginx **502/503** only when **`.deploy-in-progress`** exists (real deploy).
- Polls `/api/health` for `appReady`.
- Unregisters stray browser service workers; **Open app now** button.

Without deploy flag, transient errors return simple 503 text (not stuck maintenance).

## Health API

`GET /api/health` returns:

- `status`, `database`
- `appReady` — use for maintenance redirect
- `deployRunning`, `deployState`, `deploySha`

Stale deploy status cleared after ~45 seconds if no process running.

## App load

`ServiceWorkerCleanup` unregisters any old service workers (app does not register a PWA SW).

## If stuck on maintenance (ops)

```bash
sudo bash /var/www/NEWPROJECT/deploy/unlock-deploy.sh --force
sudo rm -f /var/www/NEWPROJECT/.deploy-in-progress
sudo systemctl restart newproject-api.service
```

Last updated: 2026-09-23 — PR #79 maintenance fixes
