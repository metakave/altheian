#!/usr/bin/env bash
# ==============================================================================
# Altheian: Google Cloud Run & Cloud SQL Automated Deployment Script
# ==============================================================================

set -euo pipefail

# Configurations (Customize if needed)
PROJECT_ID="${GCP_PROJECT_ID:-$(gcloud config get-value project 2>/dev/null || echo "")}"
REGION="${GCP_REGION:-asia-southeast1}" # Singapore (optimal for Bangladesh latency)
DB_INSTANCE_NAME="${DB_INSTANCE_NAME:-altheian-db}"
DB_NAME="${DB_NAME:-altheian_prod}"
DB_USER="${DB_USER:-altheian_user}"

echo "============================================================"
echo "🚀 Starting Altheian Deployment to Google Cloud Platform"
echo "Project ID: ${PROJECT_ID}"
echo "Region:     ${REGION}"
echo "============================================================"

if [ -z "$PROJECT_ID" ]; then
  echo "❌ Error: No GCP Project ID found."
  echo "Run: gcloud config set project YOUR_PROJECT_ID or export GCP_PROJECT_ID=YOUR_PROJECT_ID"
  exit 1
fi

# 1. Enable Required GCP Services
echo ""
echo "📦 Step 1: Enabling necessary Google Cloud APIs..."
gcloud services enable \
  run.googleapis.com \
  sqladmin.googleapis.com \
  artifactregistry.googleapis.com \
  cloudscheduler.googleapis.com \
  secretmanager.googleapis.com \
  cloudbuild.googleapis.com \
  --project="${PROJECT_ID}"

# 2. Check / Provision Cloud SQL Database
echo ""
echo "🗄️ Step 2: Checking Cloud SQL PostgreSQL instance..."
if ! gcloud sql instances describe "${DB_INSTANCE_NAME}" --project="${PROJECT_ID}" &>/dev/null; then
  echo "Creating Cloud SQL instance: ${DB_INSTANCE_NAME} (PostgreSQL 16, db-f1-micro)..."
  DB_PASSWORD=$(openssl rand -base64 18)
  gcloud sql instances create "${DB_INSTANCE_NAME}" \
    --project="${PROJECT_ID}" \
    --database-version=POSTGRES_16 \
    --tier=db-f1-micro \
    --region="${REGION}" \
    --root-password="${DB_PASSWORD}"

  echo "Creating database '${DB_NAME}' and user '${DB_USER}'..."
  gcloud sql databases create "${DB_NAME}" --instance="${DB_INSTANCE_NAME}" --project="${PROJECT_ID}"
  gcloud sql users create "${DB_USER}" --instance="${DB_INSTANCE_NAME}" --project="${PROJECT_ID}" --password="${DB_PASSWORD}"

  # Store DB connection secret
  DB_CONN_STR="postgresql+asyncpg://${DB_USER}:${DB_PASSWORD}@/${DB_NAME}?host=/cloudsql/${PROJECT_ID}:${REGION}:${DB_INSTANCE_NAME}"
  echo -n "${DB_CONN_STR}" | gcloud secrets create altheian-db-url --data-file=- --project="${PROJECT_ID}" || true
else
  echo "Cloud SQL instance '${DB_INSTANCE_NAME}' already exists."
fi

# 3. Build & Deploy FastAPI Backend to Cloud Run
echo ""
echo "⚙️ Step 3: Deploying Backend (FastAPI) to Cloud Run..."
cd backend
gcloud run deploy altheian-backend \
  --source . \
  --project="${PROJECT_ID}" \
  --region="${REGION}" \
  --platform=managed \
  --allow-unauthenticated \
  --add-cloudsql-instances="${PROJECT_ID}:${REGION}:${DB_INSTANCE_NAME}" \
  --set-env-vars="GEMINI_MODEL=gemini-1.5-flash" \
  --set-secrets="DATABASE_URL=altheian-db-url:latest" \
  --min-instances=0 \
  --max-instances=10 \
  --memory=1Gi \
  --cpu=1

BACKEND_URL=$(gcloud run services describe altheian-backend --project="${PROJECT_ID}" --region="${REGION}" --format="value(status.url)")
echo "✅ Backend deployed at: ${BACKEND_URL}"
cd ..

# 4. Build & Deploy Next.js Frontend to Cloud Run
echo ""
echo "🎨 Step 4: Deploying Frontend (Next.js) to Cloud Run..."
cd frontend
gcloud run deploy altheian-frontend \
  --source . \
  --project="${PROJECT_ID}" \
  --region="${REGION}" \
  --platform=managed \
  --allow-unauthenticated \
  --set-env-vars="NEXT_PUBLIC_API_URL=${BACKEND_URL}/api" \
  --min-instances=0 \
  --max-instances=10 \
  --memory=512Mi \
  --cpu=1

FRONTEND_URL=$(gcloud run services describe altheian-frontend --project="${PROJECT_ID}" --region="${REGION}" --format="value(status.url)")
echo "✅ Frontend deployed at: ${FRONTEND_URL}"
cd ..

# 5. Set Up Cloud Scheduler for 15-Minute News Scanning
echo ""
echo "⏰ Step 5: Setting up Cloud Scheduler (15-minute news scanner)..."
gcloud scheduler jobs create http altheian-15m-scanner \
  --project="${PROJECT_ID}" \
  --location="${REGION}" \
  --schedule="*/15 * * * *" \
  --uri="${BACKEND_URL}/api/ingest/direct-feeds" \
  --http-method=POST \
  --description="Scans Bangladeshi newspaper XML feeds and clusters news every 15 minutes" \
  --attempt-deadline=300s || echo "Scheduler job already exists or updated."

echo ""
echo "============================================================"
echo "🎉 DEPLOYMENT COMPLETE!"
echo "Public Frontend:  ${FRONTEND_URL}"
echo "API Backend:      ${BACKEND_URL}"
echo "API Docs:         ${BACKEND_URL}/docs"
echo "============================================================"
