# Next.js SaaS Starter

A small, production-minded starting point for a SaaS app: **Next.js 16 (App Router), TypeScript, PostgreSQL, session auth, roles, four languages and Docker**, wired together with as few dependencies as possible.

Built and maintained by [FuzionDev](https://github.com/FuzionDev).

## What you get

- **Auth without a third-party service.** Email and password sign-up and sign-in, passwords hashed with scrypt, database-backed sessions in an httpOnly cookie, and sign-out that deletes the session.
- **Roles.** `member` and `admin`. The first account created becomes the admin. `requireUser("admin")` protects pages and Server Actions.
- **i18n.** English, German, French and Italian. The locale comes from a cookie, then the browser's `Accept-Language`, then English.
- **PostgreSQL with Drizzle ORM.** Typed schema, SQL migrations in `drizzle/`, and a migration runner that also works inside the Docker image.
- **Docker.** Multi-stage build on Next.js standalone output, non-root user, health check, migrations applied on start.
- **Health endpoint.** `GET /api/health` returns 200 when the database answers and 503 when it does not, ready for load balancer checks.
- **CI.** GitHub Actions runs lint, type check, migrations against Postgres, build and a Docker build.

## Quick start

Requires Node.js 22 and Docker.

```bash
cp .env.example .env
docker compose up -d db      # Postgres on localhost:5432 (DB_PORT=5433 to change)
npm install
npm run db:migrate
npm run dev                  # http://localhost:3000
```

Open `/register` and create the first account. It becomes the admin and can open `/admin`.

### Run everything in Docker

```bash
docker compose --profile app up --build
```

## Project layout

```text
src/
  app/                 pages: /, /login, /register, /dashboard, /admin, /api/health
  components/          header, auth form, language switcher
  lib/auth/            password hashing, sessions, sign-in/sign-up actions
  lib/db/              Drizzle schema and connection pool
  lib/i18n/            dictionaries and locale detection
  proxy.ts             redirects signed-out visitors away from /dashboard and /admin
drizzle/               SQL migrations
scripts/migrate.mjs    applies migrations
```

## Common tasks

| Task | Command |
| --- | --- |
| Change the schema | Edit `src/lib/db/schema.ts`, then `npm run db:generate` and `npm run db:migrate` |
| Add a language | Add it to `locales` and `dictionaries` in `src/lib/i18n/dictionaries.ts` |
| Protect a page | Call `await requireUser()` (or `requireUser("admin")`) at the top of the page |
| Protect a Server Action | Call `requireUser()` inside the action. Proxy checks alone are not enough |

## Security notes

- `src/proxy.ts` only checks that a session cookie exists. The real check is `getCurrentUser()`, which validates the session in the database on every request.
- Session tokens are stored hashed (SHA-256), so a database leak does not expose usable cookies.
- Add rate limiting on `/login` and `/register` before going to production, for example at your load balancer or WAF.

## Deploying

The image listens on port 3000 and needs one environment variable, `DATABASE_URL`. It runs on any container platform. For AWS ECS Fargate, see [platform-iac-ecs](https://github.com/FuzionDev/platform-iac-ecs).

## Need help?

FuzionDev builds and runs products like this for startups: full-stack development, AWS infrastructure and resident engineering. Reach us through the [FuzionDev GitHub profile](https://github.com/FuzionDev).

## License

MIT
