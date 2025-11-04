# Troubleshooting Guide

Common issues and their solutions for the Currency Converter application.

## 🔧 Local Development Issues

### Backend Issues

#### Issue: "Cannot find module '@nestjs/core'"
**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

#### Issue: Backend fails to start
**Symptoms:** Port already in use, module errors
**Solutions:**
1. Check if port 3000 is in use:
   ```bash
   lsof -i :3000  # Mac/Linux
   netstat -ano | findstr :3000  # Windows
   ```
2. Kill the process or change port in main.ts
3. Verify all dependencies installed: `npm install`

#### Issue: API returns 500 errors
**Solutions:**
1. Check .env file exists with `CURRENCY_API_KEY`
2. Verify API key is valid
3. Check backend console for detailed error
4. Test API directly: `curl https://api.freecurrencyapi.com/v1/currencies?apikey=YOUR_KEY`

#### Issue: CORS errors in browser
**Solution:**
Add frontend URL to CORS whitelist in `backend/src/main.ts`:
```typescript
app.enableCors({
  origin: ['http://localhost:4200', 'https://your-netlify-url.app'],
  credentials: true,
});
```

### Frontend Issues

#### Issue: "Cannot find module '@angular/core'"
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

#### Issue: Material components not working
**Solutions:**
1. Verify Material is installed: `npm list @angular/material`
2. Check imports in component
3. Ensure Material theme in styles.scss
4. Clear Angular cache: `rm -rf .angular`

#### Issue: Signals not working
**Solution:**
Verify Angular version is 19+:
```bash
ng version
```
If not, update: `npm install @angular/core@19`

#### Issue: Build fails
**Common causes:**
1. TypeScript errors - check terminal output
2. Missing dependencies - run `npm install`
3. Wrong Node version - need Node 18+
4. Memory issues - increase: `NODE_OPTIONS=--max_old_space_size=4096 npm run build`

## 🌐 Deployment Issues

### Netlify Deployment

#### Issue: Build fails on Netlify
**Solutions:**
1. Check build logs in Netlify dashboard
2. Verify `netlify.toml` configuration:
   ```toml
   [build]
     base = "frontend"
     command = "npm install && npm run build"
     publish = "dist/currency-converter/browser"
   ```
3. Set Node version in environment variables: `NODE_VERSION=18`
4. Clear cache and retry: Deploy settings → Clear cache

#### Issue: Site loads but app doesn't work
**Solutions:**
1. Check browser console for errors
2. Verify backend URL in `environment.prod.ts`
3. Ensure backend is running and accessible
4. Check CORS configuration on backend
5. Test backend directly: `curl https://your-backend.com/api/currency/currencies`

#### Issue: 404 on page refresh
**Solution:**
Already configured in `netlify.toml` with redirect rule. If not working:
1. Check `netlify.toml` is in root
2. Verify publish directory is correct
3. Redeploy site

### Render/Railway Backend Deployment

#### Issue: Build fails
**Solutions:**
1. Check build logs in Render dashboard
2. Verify `package.json` has all dependencies
3. Ensure build command is correct: `npm install && npm run build`
4. Check Node version compatibility

#### Issue: Service won't start
**Solutions:**
1. Verify start command: `npm run start:prod`
2. Check environment variables are set
3. Review service logs for errors
4. Ensure PORT is not hardcoded (use `process.env.PORT || 3000`)

#### Issue: Backend sleeps (Free tier)
**Expected behavior on Render free tier:**
- Sleeps after 15 minutes of inactivity
- First request after sleep takes ~30 seconds
**Solutions:**
1. Upgrade to paid tier for 24/7 uptime
2. Use a ping service (uptime monitor)
3. Inform users of potential cold start delay

## 🐛 Runtime Issues

### API Issues

#### Issue: "Rate limit exceeded"
**Cause:** Free tier limited to 300 requests/month
**Solutions:**
1. Check usage in API dashboard
2. Implement request caching
3. Upgrade API plan
4. Use different API temporarily

#### Issue: Historical dates not working
**Solutions:**
1. Verify date format is YYYY-MM-DD
2. Check date is not in future
3. Ensure date is after 1999 (API limitation)
4. Test with known working date: 2024-01-01

#### Issue: Some currencies not available
**Expected:** Free tier supports 30 currencies only
**Solution:** List is in `currency.service.ts` - this is a limitation of free API

### Storage Issues

#### Issue: History not saving
**Solutions:**
1. Check localStorage is enabled (not in private/incognito mode)
2. Clear localStorage and try again:
   ```javascript
   localStorage.clear()
   ```
3. Check browser console for errors
4. Verify StorageService is injected correctly

#### Issue: History disappears on reload
**Solutions:**
1. Check browser allows localStorage
2. Not in incognito/private mode
3. Storage not full (unlikely, only ~10KB needed)
4. Check browser security settings

### UI Issues

#### Issue: Layout broken on mobile
**Solutions:**
1. Clear browser cache
2. Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)
3. Check viewport meta tag in index.html
4. Verify Material theme is loaded
5. Check browser DevTools for CSS errors

#### Issue: Date picker not opening
**Solutions:**
1. Verify MatDatepickerModule is imported
2. Check Material theme is loaded
3. Clear browser cache
4. Check console for JavaScript errors

#### Issue: Dropdowns empty
**Solutions:**
1. Check backend is running
2. Verify API endpoint returns data
3. Check browser console for errors
4. Test endpoint directly in browser

## 🔍 Debugging Tips

### Check Backend Health
```bash
# Test if backend is responding
curl https://your-backend.com/api/currency/currencies

# Should return JSON like:
# {"data":{"USD":"US Dollar",...}}
```

### Check Frontend-Backend Connection
1. Open browser DevTools (F12)
2. Go to Network tab
3. Perform a conversion
4. Look for API calls to backend
5. Check status codes (should be 200)
6. Examine response data

### Check localStorage
1. Open browser DevTools (F12)
2. Go to Application tab (Chrome) or Storage tab (Firefox)
3. Expand localStorage
4. Look for `conversion_history` key
5. Should see JSON array of conversions

### Enable Verbose Logging

**Backend (main.ts):**
```typescript
async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });
  // ... rest of code
}
```

**Frontend (environment.ts):**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  debug: true  // Add this
};
```

## 🆘 Getting Help

### Before Asking for Help

1. ✅ Check this troubleshooting guide
2. ✅ Review error messages in console
3. ✅ Check browser DevTools Network tab
4. ✅ Verify environment variables
5. ✅ Test with curl or Postman
6. ✅ Check deployment logs

### Information to Provide

When reporting issues, include:
- Error message (full text)
- Browser and version
- Steps to reproduce
- What you've already tried
- Screenshots of error
- Relevant code snippets

### Useful Resources

- **Angular Docs**: https://angular.io/docs
- **NestJS Docs**: https://docs.nestjs.com
- **Material Docs**: https://material.angular.io
- **FreeCurrencyAPI Docs**: https://freecurrencyapi.com/docs
- **Stack Overflow**: Search for specific errors

## 🔄 Reset Everything

If all else fails, start fresh:

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json dist
npm install
npm run build
npm run start:prod

# Frontend
cd frontend
rm -rf node_modules package-lock.json dist .angular
npm install
npm start
```

## 📱 Mobile Testing

### Test on Real Device
1. Get local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Update environment.ts: `apiUrl: 'http://YOUR_IP:3000/api'`
3. Ensure backend binds to 0.0.0.0 not localhost
4. Access from phone: `http://YOUR_IP:4200`

### Browser DevTools Mobile Emulation
1. Press F12
2. Click device toggle (Ctrl+Shift+M)
3. Select device type
4. Test responsiveness

## 🎯 Quick Fixes

### "API Key Invalid"
→ Check `.env` file in backend root
→ Verify key is correct (no spaces/quotes)

### "Network Error"
→ Backend not running
→ Wrong URL in environment config
→ CORS issue

### "Cannot convert undefined"
→ API response structure changed
→ Check data extraction logic
→ Add null checks

### Build Succeeds but Site Blank
→ Check browser console
→ Verify base href in index.html
→ Check routing configuration

## 🔧 Environment Checklist

- [ ] Node.js 18+ installed
- [ ] npm or yarn installed
- [ ] Backend .env file exists
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Ports 3000 and 4200 available
- [ ] Internet connection active
- [ ] Browser supports modern JavaScript

## 💡 Pro Tips

1. **Always check browser console first**
2. **Test backend endpoints independently**
3. **Use incognito mode to avoid cache issues**
4. **Keep backend logs visible while testing**
5. **Use browser DevTools Network tab to debug API calls**

---

Still stuck? Double-check all configuration files against the provided templates in the documentation!
