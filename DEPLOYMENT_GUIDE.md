# Complete Deployment Guide

This guide walks you through deploying both the frontend and backend of the Currency Converter application.

## Prerequisites

- GitHub account
- Netlify account (free)
- Render account (free) or Railway/Heroku

## Step 1: Push to GitHub

1. Initialize git repository:
```bash
cd currency-converter-app
git init
git add .
git commit -m "Initial commit: Currency Converter App"
```

2. Create a new repository on GitHub (https://github.com/new)
   - Name: `currency-converter-app`
   - Description: "Currency converter with Angular 19 + NestJS"
   - Public repository

3. Push to GitHub:
```bash
git remote add origin https://github.com/YOUR_USERNAME/currency-converter-app.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend (Render.com)

1. Go to https://render.com and sign up/login

2. Click "New +" → "Web Service"

3. Connect your GitHub repository

4. Configure the service:
   - **Name**: `currency-converter-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
   - **Instance Type**: Free

5. Add Environment Variable:
   - Click "Advanced" → "Add Environment Variable"
   - Key: `CURRENCY_API_KEY`
   - Value: `4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2`

6. Click "Create Web Service"

7. Wait for deployment (usually 2-5 minutes)

8. Copy your backend URL (e.g., `https://currency-converter-backend.onrender.com`)

### Alternative: Deploy Backend to Railway

1. Go to https://railway.app
2. Sign up/login with GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add service → Select backend folder
6. Add environment variable: `CURRENCY_API_KEY`
7. Deploy
8. Copy the generated URL

## Step 3: Update Frontend Configuration

1. Update `frontend/src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-url.onrender.com/api'  // Replace with your actual backend URL
};
```

2. Commit and push the changes:
```bash
git add frontend/src/environments/environment.prod.ts
git commit -m "Update production API URL"
git push origin main
```

## Step 4: Deploy Frontend (Netlify)

### Method 1: Netlify Dashboard (Recommended)

1. Go to https://netlify.com and sign up/login

2. Click "Add new site" → "Import an existing project"

3. Choose "GitHub" and authorize Netlify

4. Select your `currency-converter-app` repository

5. Configure build settings (should auto-detect from netlify.toml):
   - **Base directory**: `frontend`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `dist/currency-converter/browser`

6. Click "Deploy site"

7. Wait for deployment (usually 2-3 minutes)

8. Your site will be live at `https://random-name-12345.netlify.app`

9. (Optional) Click "Site settings" → "Change site name" to customize URL

### Method 2: Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Navigate to frontend directory:
```bash
cd frontend
```

4. Build the project:
```bash
npm install
npm run build
```

5. Deploy:
```bash
netlify deploy --prod
```

## Step 5: Verify Deployment

1. Open your Netlify URL in a browser

2. Test the following:
   - [ ] Page loads correctly
   - [ ] Currency dropdowns populate
   - [ ] Amount input accepts numbers only
   - [ ] Convert button works
   - [ ] Results display correctly
   - [ ] Historical date picker works
   - [ ] Conversion history saves
   - [ ] History persists after page reload
   - [ ] Mobile responsive layout works

## Step 6: Custom Domain (Optional)

### For Netlify:
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow instructions to configure DNS

### For Backend (Render):
1. Go to your service settings
2. Add custom domain
3. Configure DNS records

## Troubleshooting

### Frontend Issues

**Issue**: "Failed to load currencies"
- **Solution**: Check backend URL in environment.prod.ts
- **Solution**: Verify backend is running and accessible
- **Solution**: Check browser console for CORS errors

**Issue**: Page loads but nothing works
- **Solution**: Check browser console for errors
- **Solution**: Verify API endpoint URLs
- **Solution**: Clear browser cache and reload

**Issue**: Build fails on Netlify
- **Solution**: Check build logs in Netlify dashboard
- **Solution**: Verify package.json has all dependencies
- **Solution**: Ensure Node version is 18+ (set in netlify.toml)

### Backend Issues

**Issue**: Backend deployment fails
- **Solution**: Check build logs in Render dashboard
- **Solution**: Verify all dependencies are in package.json
- **Solution**: Check start command is correct

**Issue**: API returns 500 errors
- **Solution**: Check environment variable is set correctly
- **Solution**: Verify API key is valid
- **Solution**: Check backend logs for detailed errors

**Issue**: CORS errors
- **Solution**: Verify frontend URL is in CORS whitelist (main.ts)
- **Solution**: Add your Netlify domain to allowed origins
- **Solution**: Redeploy backend after CORS changes

## Post-Deployment Checklist

- [ ] Backend is accessible via HTTPS
- [ ] Frontend is accessible via HTTPS
- [ ] All features work in production
- [ ] Mobile layout is responsive
- [ ] No console errors in browser
- [ ] API calls succeed
- [ ] History persists correctly
- [ ] Historical dates work
- [ ] Tested on multiple browsers
- [ ] Tested on mobile devices

## Monitoring

### Render (Backend)
- Dashboard shows service health
- View logs: Service → Logs
- Monitor API usage
- Set up email alerts

### Netlify (Frontend)
- Dashboard shows deploy status
- View build logs
- Monitor bandwidth usage
- Analytics available on paid plans

## Updating the Application

1. Make changes locally
2. Test locally
3. Commit and push to GitHub:
```bash
git add .
git commit -m "Description of changes"
git push origin main
```

4. Render and Netlify will automatically deploy the updates

## Environment Variables Summary

### Backend (Render/Railway)
```
CURRENCY_API_KEY=4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2
```

### Frontend (Netlify)
Set in `environment.prod.ts`:
```typescript
apiUrl: 'https://your-backend-url.onrender.com/api'
```

## Cost Breakdown

- **GitHub**: Free for public repositories
- **Render**: Free tier (with limitations)
- **Netlify**: Free tier (100GB bandwidth/month)
- **Total**: $0/month

## API Rate Limits

- **FreeCurrencyAPI Free Tier**: 300 requests/month
- **Render Free Tier**: Sleeps after 15 mins of inactivity
- **Netlify Free Tier**: 100GB bandwidth/month

## Support

If you encounter issues:
1. Check documentation files
2. Review error logs
3. Verify environment variables
4. Check API rate limits
5. Test with curl/Postman

## Success!

Your Currency Converter app should now be live and accessible worldwide! 🎉

- Frontend URL: `https://your-site.netlify.app`
- Backend URL: `https://your-backend.onrender.com`
- Repository: `https://github.com/your-username/currency-converter-app`

Share these links to showcase your work!
