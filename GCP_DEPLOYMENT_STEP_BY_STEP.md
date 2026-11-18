# Complete Step-by-Step Guide: Deploying Altheian on Google Cloud Platform (GCP)
## From Account Activation ($300 Free Credit) to Live Production Deployment

This guide provides end-to-end instructions in clear bullet points to take Altheian from your local machine to a live, secure HTTPS deployment on Google Cloud.

---

## Phase 1: Signing Up & Claiming Your $300 Free Credit

* **1.1. Navigate to Google Cloud Free Program:**
  * Open your browser and go to [cloud.google.com/free](https://cloud.google.com/free).
  * Click the blue **"Get started for free"** or **"Start your free trial"** button.

* **1.2. Sign In with Your Google Account:**
  * Log in using your primary Gmail or Google Workspace account.

* **1.3. Complete Country & Terms of Service:**
  * Select your country (e.g., Bangladesh).
  * Choose what describes your organization (select **"Personal project"** or **"Individual"**).
  * Check the box to agree to the Terms of Service and click **"Continue"**.

* **1.4. Verify Identity and Add Payment Information:**
  * Enter your phone number and verify it via SMS verification code.
  * Enter your billing address and Credit / International Debit Card details.
  * *Important Note:* Google performs a temporary authorization hold (~$1 USD) to verify the card, which is refunded immediately. **You will NOT be charged automatically** once the $300 trial ends unless you explicitly click "Upgrade" in your billing settings.

* **1.5. Confirm the $300 Credit:**
  * Once the setup is complete, you will be redirected to the **Google Cloud Console** ([console.cloud.google.com](https://console.cloud.google.com)).
  * In the top-right banner, you will see your **$300 credit balance active for 90 days**.

---

## Phase 2: Project Creation & Local CLI Setup

* **2.1. Create a New Google Cloud Project:**
  * In the top navigation bar of Google Cloud Console, click the Project drop-down menu.
  * Click **"New Project"** in the top-right of the popup window.
  * Set **Project Name** to: `altheian-platform`.
  * Note the generated **Project ID** (e.g., `altheian-platform-451203`). You will use this ID in terminal commands.
  * Click **"Create"**.
  * Switch to your newly created project using the top project selector drop-down.

* **2.2. Install Google Cloud SDK (`gcloud` CLI) on macOS:**
  * Open your terminal and install the official Google Cloud CLI via Homebrew:
    ```bash
    brew install --cask google-cloud-sdk
    ```
  * Verify the installation:
    ```bash
    gcloud version
    ```

* **2.3. Authenticate and Connect `gcloud` to Your Account:**
  * Log in through your browser:
    ```bash
    gcloud auth login
    ```
  * A browser window will open. Click your Google account and grant permissions.

* **2.4. Set Your Default Project in the Terminal:**
  * Run the following command (replace `YOUR_PROJECT_ID` with your real project ID from step 2.1):
    ```bash
    gcloud config set project YOUR_PROJECT_ID
    ```

---

## Phase 3: Enable Google Cloud APIs

* **3.1. Enable Required Cloud Services:**
  * Run this single command to activate Cloud Run, Cloud SQL, Secret Manager, Cloud Build, and Cloud Scheduler:
    ```bash
    gcloud services enable \
      run.googleapis.com \
      sqladmin.googleapis.com \
      artifactregistry.googleapis.com \
      cloudscheduler.googleapis.com \
      secretmanager.googleapis.com \
      cloudbuild.googleapis.com
    ```
  * *Wait 30–60 seconds while Google Cloud provisions these services for your project.*

---

## Phase 4: Provision Cloud SQL (PostgreSQL 16)

* **4.1. Choose the Optimal Low-Latency Region:**
  * We use `asia-southeast1` (Singapore) because it provides the lowest network latency (<45ms) to visitors and news sources in Bangladesh.

* **4.2. Create the PostgreSQL 16 Instance:**
  * Run the following command (enter a strong password for `YOUR_DB_PASSWORD`):
    ```bash
    gcloud sql instances create altheian-db \
      --database-version=POSTGRES_16 \
      --tier=db-f1-micro \
      --region=asia-southeast1 \
      --root-password="YOUR_DB_PASSWORD"
    ```
  * *Note on Cost:* The `db-f1-micro` instance costs ~$7–$9/month, consuming less than 3% of your $300 free credits.

* **4.3. Create the Database & User:**
  * Create the database:
    ```bash
    gcloud sql databases create altheian_prod --instance=altheian-db
    ```
  * Create the application user:
    ```bash
    gcloud sql users create altheian_user --instance=altheian-db --password="YOUR_DB_PASSWORD"
    ```

---

## Phase 5: Store Secrets in Secret Manager

* **5.1. Save the Database Connection String Securely:**
  * Construct the Unix-socket connection string and store it in Google Secret Manager (replace `YOUR_PROJECT_ID` and `YOUR_DB_PASSWORD`):
    ```bash
    echo -n "postgresql+asyncpg://altheian_user:YOUR_DB_PASSWORD@/altheian_prod?host=/cloudsql/YOUR_PROJECT_ID:asia-southeast1:altheian-db" | \
      gcloud secrets create altheian-db-url --data-file=-
    ```

* **5.2. (Optional) Store Your Gemini API Key:**
  * If you have a Gemini API key:
    ```bash
    echo -n "YOUR_GEMINI_API_KEY" | gcloud secrets create gemini-api-key --data-file=-
    ```

---

## Phase 6: Deploy Backend (FastAPI) to Cloud Run

* **6.1. Navigate to the Backend Directory:**
  ```bash
  cd /Users/sadiq/antigravity/altheian/backend
  ```

* **6.2. Deploy Backend Container to Cloud Run:**
  * Run the deployment command (replace `YOUR_PROJECT_ID`):
    ```bash
    gcloud run deploy altheian-backend \
      --source . \
      --region=asia-southeast1 \
      --platform=managed \
      --allow-unauthenticated \
      --add-cloudsql-instances=YOUR_PROJECT_ID:asia-southeast1:altheian-db \
      --set-secrets="DATABASE_URL=altheian-db-url:latest" \
      --set-env-vars="GEMINI_MODEL=gemini-1.5-flash" \
      --min-instances=0 \
      --max-instances=5 \
      --memory=1Gi \
      --cpu=1
    ```
  * *Cloud Build will package your container, upload it to Artifact Registry, and launch the service.*
  * Copy the output Service URL (e.g., `https://altheian-backend-xxxxxx.asia-southeast1.run.app`).

* **6.3. Verify Backend Health:**
  * Open `https://altheian-backend-xxxxxx.asia-southeast1.run.app/health` in your browser.
  * You should see: `{"status": "healthy", "service": "Altheian Backend"}`.
  * Interactive Swagger documentation is live at `/docs`.

---

## Phase 7: Deploy Frontend (Next.js) to Cloud Run

* **7.1. Navigate to the Frontend Directory:**
  ```bash
  cd /Users/sadiq/antigravity/altheian/frontend
  ```

* **7.2. Deploy Frontend Container to Cloud Run:**
  * Point `NEXT_PUBLIC_API_URL` to your backend Cloud Run URL (replace `BACKEND_URL` with your actual URL from Step 6.2):
    ```bash
    gcloud run deploy altheian-frontend \
      --source . \
      --region=asia-southeast1 \
      --platform=managed \
      --allow-unauthenticated \
      --set-env-vars="NEXT_PUBLIC_API_URL=https://altheian-backend-xxxxxx.asia-southeast1.run.app/api" \
      --min-instances=0 \
      --max-instances=5 \
      --memory=512Mi \
      --cpu=1
    ```
  * Copy your public frontend URL (e.g., `https://altheian-frontend-xxxxxx.asia-southeast1.run.app`).

* **7.3. Test the Live Website:**
  * Open the frontend URL in your browser.
  * Verify that the bilingual switcher, Live Newspaper Radar, and Topic analysis pages load cleanly.

---

## Phase 8: Automate 15-Minute News Scanning (Cloud Scheduler)

* **8.1. Create the Scheduled Cron Job:**
  * Run the following command to schedule automatic background scanning every 15 minutes (replace `BACKEND_URL`):
    ```bash
    gcloud scheduler jobs create http altheian-15m-scanner \
      --location=asia-southeast1 \
      --schedule="*/15 * * * *" \
      --uri="https://altheian-backend-xxxxxx.asia-southeast1.run.app/api/ingest/direct-feeds" \
      --http-method=POST \
      --description="Scans Prothom Alo, Daily Star, Dhaka Tribune feeds every 15 mins"
    ```

---

## Phase 9: Automated Alternative via `deploy-gcp.sh`

* **9.1. Run the All-in-One Deployment Script:**
  * If you prefer to run the entire deployment automatically in one step, execute the pre-configured script from the root folder:
    ```bash
    cd /Users/sadiq/antigravity/altheian
    ./deploy-gcp.sh
    ```
  * The script will execute Steps 3 through 8 automatically and print your live URLs.

---

## Phase 10: Mapping a Custom Domain (Optional)

* **10.1. Map Your Custom Domain (e.g. `altheian.com`):**
  * Open [Google Cloud Console > Cloud Run](https://console.cloud.google.com/run).
  * Click **"Manage Custom Domains"** in the top bar.
  * Click **"Add Mapping"**:
    * Select service: `altheian-frontend`.
    * Enter your domain (e.g., `altheian.com` or `www.altheian.com`).
  * Cloud Run will display the required DNS records (A and CNAME).
  * Add these records at your domain registrar (e.g., Cloudflare, Namecheap, GoDaddy).
  * Google Cloud automatically provisions and renews free SSL certificates within 15–30 minutes.

---

## Phase 11: Free Credit & Cost Monitoring Tips

* **11.1. Check Your Remaining Balance Anytime:**
  * Visit [Google Cloud Billing Console](https://console.cloud.google.com/billing).
  * Review the "Promotions / Credits" widget to see your remaining $300 balance and remaining days.

* **11.2. Why Cloud Run is Cost-Effective:**
  * With `--min-instances=0`, when nobody is visiting your site, Cloud Run scales to zero instances and charges $0.
  * You only pay tiny fractions of a cent per request and for the database instance (`db-f1-micro`), meaning the $300 credit can easily power this setup for the full 90-day trial period.
