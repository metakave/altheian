# Altheian GCP Deployment Guide

This document contains the production GCP deployment details for Altheian so any AI assistant or developer can deploy, inspect, and manage the live server.

## 1. Server & SSH Access
- **Provider:** Google Cloud Platform (GCP)
- **VM Name:** `test-vm`
- **Public IP:** `35.240.170.24`
- **Domain:** `https://altheian.com`
- **SSH User:** `sadiq`
- **SSH Key:** `~/.ssh/altheian_gcp`
- **Remote Project Path:** `~/altheian/`

### Connect via SSH
```bash
ssh -i ~/.ssh/altheian_gcp sadiq@35.240.170.24
```

## 2. Docker Services
The application runs via Docker Compose in `~/altheian/`:
- **`altheian-frontend`**: Next.js production server (port `3000:8080`)
- **`altheian-backend`**: FastAPI backend (port `8000:8080`)
- **`altheian-db`**: PostgreSQL 16 (`postgres:16-alpine`, port `5432:5432`)
  - **Database:** `altheian_dev`
  - **User:** `postgres`

### Check Container Status
```bash
ssh -i ~/.ssh/altheian_gcp sadiq@35.240.170.24 "docker compose -f ~/altheian/docker-compose.yml ps"
```

## 3. Deploying Updates

### Step 1: Sync Code to VM
```bash
rsync -avz -e "ssh -i ~/.ssh/altheian_gcp" \
  --exclude="node_modules" \
  --exclude=".next" \
  --exclude="__pycache__" \
  --exclude=".git" \
  --exclude="venv" \
  backend frontend sadiq@35.240.170.24:~/altheian/
```

### Step 2: Rebuild & Restart Containers
```bash
ssh -i ~/.ssh/altheian_gcp sadiq@35.240.170.24 "cd ~/altheian && docker compose build backend frontend && docker compose up -d backend frontend"
```

## 4. Database & Ingestion
- **Query PostgreSQL:**
  ```bash
  ssh -i ~/.ssh/altheian_gcp sadiq@35.240.170.24 "docker exec altheian-db psql -U postgres -d altheian_dev -c \"SELECT id, neutral_headline_en, created_at FROM topics ORDER BY id;\""
  ```
- **Scheduled GDELT Scan (Cron):**
  - Configured in `/etc/cron.d/altheian-daily-gdelt` on the VM.
  - Runs twice daily at `01:00 UTC` (7:00 AM BST) and `12:00 UTC` (6:00 PM BST) via `POST http://127.0.0.1:8000/api/ingest/trigger`.
