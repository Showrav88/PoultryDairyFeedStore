# Database, VPS connection, and pgAdmin

## On the VPS (check connection)

```bash
ssh root@YOUR_VPS_IP
sudo systemctl status postgresql
sudo grep DATABASE_URL /var/www/NEWPROJECT/.env
cd /var/www/NEWPROJECT && set -a && source .env && set +a
psql "$DATABASE_URL" -c "SELECT 1 AS ok;"
curl -fsS http://127.0.0.1:5001/api/health
```

Default deployment uses:

- Host: `127.0.0.1:5432`
- Database / user: `newproject`
- Password: in `.env` only (never commit)

## pgAdmin from your PC (recommended: SSH tunnel)

**Do not** expose PostgreSQL port 5432 to the public internet.

1. On PC: `ssh -L 5433:127.0.0.1:5432 root@YOUR_VPS_IP` (keep open)
2. pgAdmin: Host `127.0.0.1`, Port **5433**, user/password from `DATABASE_URL`
3. Edit production data with care — prefer app UI for normal changes

## Backup before manual SQL

```bash
sudo -u postgres pg_dump newproject > /tmp/newproject-backup.sql
```

## App vs database

Prisma schema: `prisma/schema.prisma`. Migrations: `npx prisma migrate deploy` on VPS during deploy.

## Related

- `DEPLOYMENT.md` — full VPS setup
- `docs/individual/06-deployment-maintenance-and-ops.md`

Last updated: 2026-09-23
