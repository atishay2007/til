# Deployment Checklist

## Pre-Deploy
- Set `NODE_ENV=production` and keep secrets (`JWT_SECRET`, `DATABASE_URL`) in environment variables, never in Git.
- Pin Node runtime version in `Dockerfile` and `package.json` `engines`.
- Verify `/api/notes` or `/health` returns `200 OK` without touching external dependencies unnecessarily.

## Networking & Reverse Proxy
- Terminate TLS at the reverse proxy (Nginx, Caddy, or platform edge) and forward `X-Forwarded-For`.
- Bind app server to `0.0.0.0:$PORT` so container orchestrators can route traffic.

## Rollout & Monitoring
- Run database migrations before shifting traffic to the new container revision.
- Log structured JSON to `stdout`/`stderr` so cloud log collectors can index errors and latency.
