# DEPLOYMENT.md

## 0) Requirements

- Ubuntu 22.04+ VPS (recommended)
- Docker + Docker Compose plugin
- A domain pointing to your VPS IP (A record)
- Open ports: **80**, **443** (and optionally close everything else)

---

## 1) DNS

In your DNS provider:

- `A` record:
  - `YOUR_DOMAIN` → `YOUR_VPS_IP`

Wait until DNS propagates (usually minutes, sometimes longer).

---

## 2) Server setup (Docker)

Install Docker + Compose on Ubuntu:

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg

sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(. /etc/os-release && echo \"$VERSION_CODENAME\") stable" | \
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
```

(Optional) Run docker without sudo:

```bash
sudo usermod -aG docker $USER
# relogin / restart shell after
```

---

## 3) Clone repository

```bash
cd /opt
sudo mkdir -p stereo-tunes
sudo chown -R $USER:$USER stereo-tunes
cd stereo-tunes

git clone <YOUR_PRIVATE_REPO_URL> repo
```

Expected layout:

```
/opt/stereo-tunes
  docker-compose.yml
  Caddyfile
  .env.db
  .env.api
  .env.web
  repo/        ← cloned repo
```

---

## 4) Create env files

Create files next to `docker-compose.yml`:

### `.env.db`

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=listening
```

### `.env.api`

```env
NODE_ENV=production
PORT=4000

DATABASE_URL=postgresql://postgres:postgres@postgres:5432/listening?schema=public
REDIS_URL=redis://redis:6379

YOUTUBE_API_KEY=REPLACE_ME
YOUTUBE_DEFAULT_REGION=RU
YOUTUBE_DEFAULT_LANGUAGE=ru

CLIENT_URL=https://YOUR_DOMAIN
```

### `.env.web`

```env
NEXT_PUBLIC_API_HTTP=https://YOUR_DOMAIN/graphql
NEXT_PUBLIC_API_WS=wss://YOUR_DOMAIN/graphql
NEXT_PUBLIC_DONATE_URL=https://pay.cloudtips.ru/...
```

> Important: `NEXT_PUBLIC_*` variables are injected at **build time** (Next.js).
> In this setup they must be present during the docker build.

---

## 5) Caddyfile

Example `Caddyfile` for single-domain setup:

```caddy
YOUR_DOMAIN {
  encode gzip

  # Web (Next.js)
  reverse_proxy web:3000

  # GraphQL API (HTTP + WebSockets)
  handle_path /graphql* {
    reverse_proxy api:4000
  }
}
```

Replace `YOUR_DOMAIN` with your real domain.

---

## 6) Build & start

From `/opt/stereo-tunes`:

```bash
docker compose up -d --build
docker compose ps
```

Caddy will automatically request SSL certificates from Let's Encrypt.

---

## 7) Run DB migrations (Prisma)

```bash
docker compose exec api npx prisma migrate deploy
```

If you need to check prisma config:

```bash
docker compose exec api ls -la prisma
docker compose exec api cat prisma/prisma.config.ts
```

---

## 8) Verify

- Open: `https://YOUR_DOMAIN`
- Check API: `https://YOUR_DOMAIN/graphql` (GraphQL endpoint)
- Check logs:

```bash
docker compose logs -f --tail=200 api
docker compose logs -f --tail=200 web
docker compose logs -f --tail=200 caddy
```

---

## 9) Updating to a new version

```bash
cd /opt/stereo-tunes/repo
git pull

cd /opt/stereo-tunes
docker compose up -d --build

docker compose exec api npx prisma migrate deploy
```

---

## 10) Troubleshooting

### SSL / domain not working

- Ensure DNS A record points to correct IP.
- Ensure ports 80/443 are open.
- Check:

```bash
docker compose logs -f --tail=200 caddy
```

### Queries work but subscriptions don’t

- Ensure WebSocket URL is correct:
  - `NEXT_PUBLIC_API_WS=wss://YOUR_DOMAIN/graphql`
- Ensure Caddy routes `/graphql` to api.
- Check api logs for WS connect events.

### “YouTube blocked” for RU users

- YouTube may require VPN for some users.
- The app can show a “Turn VPN on” overlay depending on availability checks.

### Clean docker disk

```bash
docker system df
docker image prune -a
docker builder prune
```

Use with caution.

---
