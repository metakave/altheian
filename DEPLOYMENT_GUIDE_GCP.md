# Altheian: Google Cloud Platform (GCP) Deployment Guide

This guide walks you through deploying the complete Altheian platform to Google Cloud using serverless containers (**Cloud Run**), managed PostgreSQL (**Cloud SQL**), and automated scanning (**Cloud Scheduler**).

---

## Architecture Overview

* **Frontend**: Next.js 16 (App Router) running as a standalone container on **Cloud Run**.
* **Backend**: FastAPI (Python 3.12) running on **Cloud Run**.
* **Database**: PostgreSQL 16 on **Cloud SQL** (connected via Unix socket/Cloud SQL Auth proxy).
* **Automated News Scanner**: **Cloud Scheduler** triggering `POST /api/ingest/direct-feeds` every 15 minutes.
* **Secrets**: Managed with **Google Secret Manager**.

---

## 1. Local Container Testing (Docker Compose)

Before deploying to the cloud, you can test the production containers locally:

```bash
docker compose up --build
```

* Frontend: `http://localhost:3000`
* Backend API: `http://localhost:8000`
* PostgreSQL: `localhost:5432`

---

## 2. One-Click Cloud Deployment Script

We have provided a fully automated deployment script: `deploy-gcp.sh`.

### Prerequisites:
1. Install `gcloud` CLI (if not already installed):
   ```bash
   brew install --cask google-cloud-sdk
   ```
2. Log in and configure your project:
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

### Run Deployment:
```bash
./deploy-gcp.sh
```

---

## 3. Manual Step-by-Step Deployment (If Preferred)

### Step 3.1: Enable APIs
```bash
gcloud services enable \
  run.googleapis.com \
  sqladmin.googleapis.com \
  artifactregistry.googleapis.com \
  cloudscheduler.googleapis.com \
  secretmanager.googleapis.com \
  cloudbuild.googleapis.com
```

### Step 3.2: Provision Database (Cloud SQL)
```bash
gcloud sql instances create altheian-db \
  --database-version=POSTGRES_16 \
  --tier=db-f1-micro \
  --region=asia-southeast1 \
  --root-password="YOUR_SECURE_PASSWORD"

gcloud sql databases create altheian_prod --instance=altheian-db
gcloud sql users create altheian_user --instance=altheian-db --password="YOUR_SECURE_PASSWORD"
```

### Step 3.3: Deploy Backend (FastAPI)
```bash
cd backend
gcloud run deploy altheian-backend \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --add-cloudsql-instances PROJECT_ID:asia-southeast1:altheian-db \
  --set-env-vars "DATABASE_URL=postgresql+asyncpg://altheian_user:YOUR_SECURE_PASSWORD@/altheian_prod?host=/cloudsql/PROJECT_ID:asia-southeast1:altheian-db,GEMINI_MODEL=gemini-1.5-flash"
```

Save the generated URL: `https://altheian-backend-xxxxxx.a.run.app`.

### Step 3.4: Deploy Frontend (Next.js)
```bash
cd ../frontend
gcloud run deploy altheian-frontend \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --set-env-vars "NEXT_PUBLIC_API_URL=https://altheian-backend-xxxxxx.a.run.app/api"
```

Save the generated URL: `https://altheian-frontend-xxxxxx.a.run.app`.

### Step 3.5: Set Up 15-Minute News Scanning Cron
```bash
gcloud scheduler jobs create http altheian-15m-scanner \
  --location=asia-southeast1 \
  --schedule="*/15 * * * *" \
  --uri="https://altheian-backend-xxxxxx.a.run.app/api/ingest/direct-feeds" \
  --http-method=POST
```

---

## 4. Custom Domain Setup (e.g. altheian.com)

1. Open **Google Cloud Console > Cloud Run > Manage Custom Domains**.
2. Map `altheian-frontend` to `altheian.com` / `www.altheian.com`.
3. Add the DNS records (A/CNAME) at your domain registrar. Cloud Run automatically generates and renews managed SSL certificates.
