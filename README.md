# Currency Converter Application

A full-stack currency converter application built with Angular 19 (standalone with signals), Angular Material, and NestJS.

## Features

- 🔄 Real-time currency conversion using FreeCurrencyAPI
- 📅 Historical exchange rate conversion (select any date)
- 📊 Conversion history with date/time tracking
- 💾 Persistent storage (survives page reloads)
- 📱 Mobile-first responsive design
- ⚡ Loading indicators for API requests
- 🎨 Modern UI with Angular Material

## Tech Stack

### Frontend
- Angular 19 (Standalone components with Signals)
- Angular Material
- TypeScript
- RxJS

### Backend
- NestJS
- TypeScript
- Axios for API calls

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

### Clone the repository
```bash
git clone <repository-url>
cd currency-converter-app
```

### Backend Setup
```bash
cd backend
npm install
npm run start:dev
```

The backend will run on `http://localhost:3000`

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:4200`

## API Documentation

The backend uses FreeCurrencyAPI:
- Latest rates: `/api/currency/latest`
- Historical rates: `/api/currency/historical?date=YYYY-MM-DD`
- Available currencies: `/api/currency/currencies`

## Project Structure

```
currency-converter-app/
├── backend/               # NestJS backend
│   ├── src/
│   │   ├── currency/     # Currency module
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
├── frontend/             # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── models/
│   │   │   └── directives/
│   │   └── main.ts
│   └── package.json
└── README.md
```

## Features Explained

### Currency Conversion
- Select source and target currencies from dropdown
- Enter amount to convert
- Real-time conversion with loading indicator

### Historical Rates
- Date picker to select any historical date
- Fetches exchange rates for that specific date
- Converts using historical rates

### Conversion History
- Automatically saves every conversion
- Displays date and time of conversion
- Persists in browser localStorage
- Survives page reloads

## Deployment

### Backend
Deploy to platforms like:
- Heroku
- Railway
- Render
- AWS/GCP/Azure

### Frontend
Deploy to platforms like:
- Netlify
- Vercel
- Firebase Hosting

## Environment Variables

Backend `.env` file:
```
CURRENCY_API_KEY=4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2
PORT=3000
```

Frontend `environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

## License

MIT
