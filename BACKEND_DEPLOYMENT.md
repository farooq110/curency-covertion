# Backend Deployment Guide

## Deploy to Render.com (Recommended - Free Tier Available)

1. Create a Render account at https://render.com
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: currency-converter-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm run start:prod`
5. Add Environment Variable:
   - Key: `CURRENCY_API_KEY`
   - Value: `4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2`
6. Click "Create Web Service"
7. Copy the deployed URL (e.g., https://currency-converter-backend.onrender.com)
8. Update frontend environment.prod.ts with this URL

## Deploy to Railway.app (Alternative)

1. Create a Railway account at https://railway.app
2. Create a new project
3. Deploy from GitHub repo
4. Set Root Directory to `backend`
5. Add Environment Variables:
   - `CURRENCY_API_KEY=4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2`
6. Deploy
7. Copy the deployed URL
8. Update frontend environment.prod.ts

## Deploy to Heroku (Alternative)

1. Install Heroku CLI
2. Navigate to backend directory:
   ```bash
   cd backend
   heroku create currency-converter-backend
   heroku config:set CURRENCY_API_KEY=4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```
3. Copy the deployed URL
4. Update frontend environment.prod.ts

## Important: Update Frontend Configuration

After deploying the backend, update `frontend/src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-url.com/api'  // Replace with actual backend URL
};
```

Then rebuild and redeploy the frontend.
