# Deploying to Render — Step-by-Step Guide

This guide walks you through deploying both the **Rust Axum Backend** and the **React Frontend** on Render with zero hassle.

---

## 🌟 Method 1: 1-Click Render Blueprint (Recommended)

Render uses the [`render.yaml`](file:///c:/Users/Admin/MSEC-hackathon/render.yaml) file in your repository to automatically configure and link both the Rust backend and React frontend services.

### Steps:

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Add Rust Axum backend and Render deployment configuration"
   git push origin main
   ```

2. **Go to Render Dashboard**:
   - Open [dashboard.render.com](https://dashboard.render.com).
   - Click the blue **`New +`** button in the top right.
   - Select **`Blueprint`**.

3. **Connect Your Repository**:
   - Connect your GitHub account and select the `MSEC-hackathon` repository.
   - Click **`Apply`**.

4. **Add Environment Variable for Database**:
   - In the Blueprint setup screen, set `DATABASE_URL` to your Supabase connection string:
     ```text
     postgresql://postgres:Vinay%40776742@db.pelihllzgjliniwszqdj.supabase.co:5432/postgres?sslmode=require
     ```
   - Click **`Apply`**.

5. **Done!**
   - Render will build your Docker image, apply Supabase migrations, start your backend on high performance, and publish your React frontend with SPA routing enabled.

---

## 🛠️ Method 2: Manual Web Service Setup (If deploying Backend only)

If you only want to deploy the Rust Backend as a standalone Web Service on Render:

1. In Render Dashboard, click **`New +` ➔ `Web Service`**.
2. Connect your GitHub repository.
3. Configure the following settings:
   - **Name**: `sih-2026-backend`
   - **Language / Runtime**: `Docker`
   - **Region**: `Singapore` *(to match your Supabase database region for minimum latency)*
   - **Docker Command / Path**:
     - **Docker Build Context**: `./backend`
     - **Dockerfile Path**: `./backend/Dockerfile`
   - **Instance Type**: `Free`
4. In **Environment Variables**, add:
   - `DATABASE_URL` = `postgresql://postgres:Vinay%40776742@db.pelihllzgjliniwszqdj.supabase.co:5432/postgres?sslmode=require`
   - `HOST` = `0.0.0.0`
   - `PORT` = `8088`
   - `ADMIN_PASSWORD` = `admin123`
   - `JWT_SECRET` = `your-super-secret-key`
   - `UPLOAD_DIR` = `/app/uploads`
   - `SUPABASE_URL` = `https://pelihllzgjliniwszqdj.supabase.co`
   *(Optional)* `GEMINI_API_KEY` = `your_gemini_key`
   *(Optional)* `RESEND_API_KEY` = `your_resend_key`
5. In **Health Check Path**, enter: `/api/health`
6. Click **`Create Web Service`**.

---

## 🔍 How to Verify Deployment on Render

Once Render finishes the build:
1. Open your live backend URL (e.g. `https://sih-2026-backend.onrender.com/api/health`).
2. You will receive:
   ```json
   {
     "service": "SIH 2026 Rust Backend",
     "status": "ok",
     "timestamp": "..."
   }
   ```
3. Your database logs will show:
   ```text
   INFO sih_backend::db: 🔌 Connecting to PostgreSQL / Supabase database...
   INFO sih_backend::db: ✅ PostgreSQL / Supabase connection established.
   INFO sih_backend::db: ✅ Database schema verified and initialized.
   ```
