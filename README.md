STEREO TUNES

A service which provide sync together listening.

To run the project:

1. Rename the "local.docker-compose.yml" to "docker-compose.yml"
2. Start the docker container
3. Start the turborepo with "npm run start"

# Stereo Tunes 🎧

Stereo Tunes is a lightweight **listen-together** web app: create a room, queue YouTube tracks, chat, react on moments, and stay synced in real time.

**Demo:** 

https://github.com/user-attachments/assets/377d4f0b-1ae7-4ecf-9792-02d66b227b97





---

## What you can do

- **Rooms** — create/join with a short room code
- **Queue** — search YouTube and add tracks to a shared queue
- **Sync playback** — play/pause/seek with real-time state updates (WebSocket subscriptions)
- **Reactions & Moments** — drop emoji reactions during playback, see them on a timeline, jump to moments
- **Recap** — room recap with best tracks/moments + top contributors
- **Presence** — see who’s online
- **Live chat** — member messages + system events (join/leave/track/reaction)

---

## Tech stack

- **Web:** Next.js (App Router), Apollo Client, Tailwind
- **API:** NestJS GraphQL, Prisma
- **Realtime:** GraphQL Subscriptions (graphql-ws)
- **Storage:** Postgres + Redis
- **Reverse proxy / SSL:** Caddy
- **Monorepo:** Turborepo

---

## Repository structure

```
apps/
  web/        # Next.js client
  server/     # NestJS GraphQL API
packages/     # shared packages (if any)
```

---

## Local development

### 1) Prerequisites

- Node.js 20+
- Docker + Docker Compose

### 2) Install dependencies

```bash
npm ci
```

### 3) Start databases

From repo root:

```bash
docker compose up -d postgres redis
```

### 4) Configure environment variables

Create local env files:

- `apps/server/.env` (or `.env.api` if you keep root envs)
- `apps/web/.env.local`

Minimal examples (adjust to your setup):

**API**

```env
PORT=4000
DATABASE_URL=postgresql://user:pass@localhost:5432/listening?schema=public
REDIS_URL=redis://localhost:6379
YOUTUBE_API_KEY=YOUR_KEY
CLIENT_URL=http://localhost:3000
```

**Web**

```env
NEXT_PUBLIC_API_HTTP=http://localhost:4000/graphql
NEXT_PUBLIC_API_WS=ws://localhost:4000/graphql
NEXT_PUBLIC_DONATE_URL=https://example.com
```

### 5) Run migrations

```bash
cd apps/server
npx prisma migrate dev
```

### 6) Run the monorepo

From repo root:

```bash
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000/graphql

---

## Production deployment

Deployment is documented in **DEPLOYMENT.md** (Docker Compose + Caddy + env files).

---

## Notes

- YouTube playback/search availability depends on your region/network restrictions.
- Subscriptions require WebSocket support on the reverse proxy (already configured with Caddy in the provided setup).

---

## License

MIT

---

## Contact

If you want to buy the project or request improvements:

- Instagram: https://www.instagram.com/hilensss/
