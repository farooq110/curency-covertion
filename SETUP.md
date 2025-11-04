# Setup Instructions

## Quick Start (Local Development)

### Prerequisites
- Node.js v18 or higher
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm run start:dev
```

Backend will run on http://localhost:3000

### Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the Angular development server:
```bash
npm start
```

Frontend will run on http://localhost:4200

## Testing the Application

1. Open browser to http://localhost:4200
2. Select currencies from dropdowns
3. Enter an amount
4. Click "Convert" to see results
5. Optionally select a historical date for past exchange rates
6. View conversion history below the converter

## Deployment

### Frontend (Netlify)

The frontend is configured to deploy to Netlify automatically when you push to GitHub.

1. Push code to GitHub
2. Connect repository to Netlify
3. Netlify will automatically detect the configuration from netlify.toml
4. Deploy will start automatically

### Backend (Render/Railway/Heroku)

See BACKEND_DEPLOYMENT.md for detailed backend deployment instructions.

## Environment Configuration

### Backend (.env)
```
CURRENCY_API_KEY=4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2
PORT=3000
```

### Frontend (environment.prod.ts)
After deploying backend, update:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-deployed-backend-url.com/api'
};
```

## Features

✅ Real-time currency conversion
✅ Historical exchange rates
✅ Persistent conversion history
✅ Mobile-first responsive design
✅ Loading indicators
✅ Material Design UI
✅ Angular 19 with Signals
✅ Standalone components
✅ Custom directives

## Troubleshooting

**Backend not connecting:**
- Check if backend is running on port 3000
- Verify CORS is enabled in main.ts
- Check API key is correct in .env file

**Frontend not loading:**
- Ensure backend URL is correct in environment.ts
- Check browser console for errors
- Verify all npm dependencies are installed

**API rate limits:**
- Free tier: 300 requests per month
- Consider caching responses if needed
- Check rate limit headers in API responses
