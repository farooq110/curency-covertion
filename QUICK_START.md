# 🚀 Quick Start Reference

## Local Development (5 minutes)

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run start:dev
```
Backend runs on: http://localhost:3000

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs on: http://localhost:4200

## Deployment (15 minutes)

### 1. GitHub
```bash
# Create repo on github.com first
git remote add origin https://github.com/YOUR_USERNAME/currency-converter-app.git
git push -u origin main
```

### 2. Backend (Render.com)
- Go to render.com → New Web Service
- Connect GitHub repo
- Root directory: `backend`
- Add env var: `CURRENCY_API_KEY=4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2`
- Deploy → Copy URL

### 3. Update Frontend
Edit `frontend/src/environments/environment.prod.ts`:
```typescript
apiUrl: 'https://your-backend.onrender.com/api'
```

Commit and push.

### 4. Frontend (Netlify)
- Go to netlify.com → New site from Git
- Select repo → Deploy
- Done! 🎉

## File Structure at a Glance

```
currency-converter-app/
├── backend/
│   ├── src/currency/
│   │   ├── currency.controller.ts  # API endpoints
│   │   ├── currency.service.ts     # FreeCurrencyAPI calls
│   │   └── currency.module.ts
│   └── src/main.ts                 # Entry point + CORS
│
├── frontend/
│   ├── src/app/
│   │   ├── components/currency-converter/  # Main component
│   │   ├── services/                       # API + Storage
│   │   ├── directives/                     # NumberOnly
│   │   └── models/                         # TypeScript types
│   └── src/environments/                   # Config
│
└── Documentation/                          # All guides
```

## Key Commands

```bash
# Backend
npm run start:dev    # Development
npm run build        # Production build
npm run start:prod   # Production server

# Frontend
npm start            # Development (port 4200)
npm run build        # Production build
```

## Essential URLs

- **FreeCurrencyAPI Docs**: https://freecurrencyapi.com/docs/
- **Angular Material**: https://material.angular.io/
- **NestJS Docs**: https://docs.nestjs.com/
- **Render**: https://render.com
- **Netlify**: https://netlify.com

## Environment Variables

**Backend (.env)**
```
CURRENCY_API_KEY=4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2
PORT=3000
```

**Frontend (environment.prod.ts)**
```typescript
apiUrl: 'https://your-backend-url.com/api'
```

## Testing Checklist

Local:
- [ ] Backend responds at localhost:3000/api/currency/currencies
- [ ] Frontend loads at localhost:4200
- [ ] Currencies dropdown populates
- [ ] Conversion works
- [ ] Historical date works
- [ ] History saves and persists

Production:
- [ ] All above features work
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Cross-browser compatible

## Common Issues

**CORS Error**
→ Check backend CORS settings in `main.ts`
→ Add frontend URL to allowed origins

**API 500 Error**
→ Verify CURRENCY_API_KEY is set
→ Check backend logs

**Build Failed**
→ Run `npm install` in both folders
→ Check Node version (need 18+)

**History Not Persisting**
→ Check localStorage in browser DevTools
→ Ensure not in private/incognito mode

## Features Overview

✅ Real-time conversion (30+ currencies)
✅ Historical rates (1999-today)
✅ Conversion history (last 50)
✅ Persistent storage (localStorage)
✅ Mobile-first responsive
✅ Loading indicators
✅ Input validation
✅ Error handling

## Tech Stack Summary

- Angular 19 (standalone + signals)
- Angular Material
- NestJS
- TypeScript
- FreeCurrencyAPI
- localStorage

## Support Files

- `README.md` - Overview
- `SETUP.md` - Detailed setup
- `DEPLOYMENT_GUIDE.md` - Complete deployment
- `TECHNICAL_DOCS.md` - Architecture
- `PROJECT_SUMMARY.md` - This summary

---

**Need help?** Check the documentation files in the project root!
