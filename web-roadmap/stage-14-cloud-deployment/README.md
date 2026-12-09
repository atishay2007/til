# Stage 14: Cloud & Deployment Notes

Containerization and production readiness notes for shipping Node.js web apps:
- `Dockerfile`: Alpine-based Node 20 image running as non-root `node` user with a built-in `HEALTHCHECK`
- `deploy-checklist.md`: environment config, TLS/reverse proxy, migrations, and structured logging notes

Build and run locally:
```bash
docker build -t vit-survival-hub .
docker run -p 3000:3000 vit-survival-hub
```
