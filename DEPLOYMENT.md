# Deployment Guide

CI/CD pipeline that builds Docker images for the Laravel backend and Vue
frontend, pushes them to the DigitalOcean Container Registry (`saip-registry`),
and deploys them to the droplet at `146.190.153.45` via SSH + Docker Compose.

## What was added

- `backend/Dockerfile` — PHP 8.2-FPM + Nginx + Supervisor image for Laravel.
- `backend/docker/*` — nginx config, supervisord config, entrypoint script
  (runs `migrate --force`, caches config/routes/views on boot).
- `frontend/Dockerfile` — multi-stage Node build → static Nginx image for the
  Vite/Vue SPA.
- `deploy/docker-compose.yml` — compose file that runs both images on the
  droplet.
- `.github/workflows/deploy.yml` — GitHub Actions pipeline:
  1. Detects whether `backend/` and/or `frontend/` changed.
  2. Builds & pushes the changed image(s) to
     `registry.digitalocean.com/saip-registry`.
  3. SSHes into the droplet, pulls the new image(s), and runs
     `docker compose up -d`.

## One-time setup

### 1. GitHub repository secrets

Add these under **Settings → Secrets and variables → Actions**:

| Secret                      | Value                                                              |
| --------------------------- | ------------------------------------------------------------------ |
| `DIGITALOCEAN_ACCESS_TOKEN` | Your DO API token (rotate the one pasted in chat — see note below) |
| `DEPLOY_HOST`               | `146.190.153.45`                                                   |
| `DEPLOY_USER`               | SSH user on the droplet (e.g. `root` or a deploy user)             |
| `DEPLOY_SSH_KEY`            | Private key that can SSH into the droplet                          |

> ⚠️ **Rotate the DigitalOcean API token you pasted in chat.** It was exposed
> in plaintext, so revoke it in the DO control panel and generate a new one
> before using this pipeline, then store only the new one as a secret.

### 2. Droplet prerequisites (run once via SSH)

```bash
# Install Docker + Compose plugin
curl -fsSL https://get.docker.com | sh

# Install doctl (DigitalOcean CLI, used for registry auth)
curl -sL https://github.com/digitalocean/doctl/releases/download/v1.104.0/doctl-1.104.0-linux-amd64.tar.gz \
  | tar -xzv && sudo mv doctl /usr/local/bin

mkdir -p /opt/bizpath
cd /opt/bizpath
```

Create `/opt/bizpath/.env.backend` on the droplet with your production Laravel
env values (DB credentials, `APP_KEY`, etc.) — this file is referenced by
`deploy/docker-compose.yml` via `env_file` and is **not** committed to git.

### 3. Point your domains at the droplet

Create A records for `bizpath.org` and `api.bizpath.org` pointing to
`146.190.153.45`. Put a reverse proxy (Nginx or Caddy) or a DO Load Balancer in
front of the two containers to handle TLS and route:

- `bizpath.org` → `127.0.0.1:8081` (frontend container)
- `api.bizpath.org` → `127.0.0.1:8080` (backend container)

### 4. First deploy

Push to `main`, or trigger manually via **Actions → Deploy BizPath → Run
workflow**.

## Notes

- The backend `.env` `DB_HOST` you configured
  (`matarat-db-do-user-21286479-0.d.db.ondigitalocean.com`) currently fails to
  resolve via DNS. Double-check the exact hostname in the DO dashboard under
  **Databases → matarat-db → Connection Details** before deploying, and update
  `/opt/bizpath/.env.backend` on the droplet accordingly.
- The pipeline only rebuilds an image when files under that app's folder
  change (or when run manually), to keep deploys fast.
