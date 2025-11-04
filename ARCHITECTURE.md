# Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │           Angular 19 Frontend (Port 4200)             │    │
│  │                                                       │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │     Components (Standalone)                 │    │    │
│  │  │  - CurrencyConverterComponent (Signals)     │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │                                                       │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │     Services                                │    │    │
│  │  │  - CurrencyService (HTTP)                   │    │    │
│  │  │  - StorageService (localStorage)            │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │                                                       │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │     Directives                              │    │    │
│  │  │  - NumberOnlyDirective                      │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │                                                       │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │     Angular Material                        │    │    │
│  │  │  Cards, Forms, Buttons, Icons, DatePicker   │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  └───────────────────────────────────────────────────────┘    │
│                           │                                    │
│                           │ HTTP Requests                      │
│                           ▼                                    │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │
┌───────────────────────────┼─────────────────────────────────────┐
│                           │                                     │
│                           ▼                                     │
│  ┌───────────────────────────────────────────────────────┐    │
│  │        NestJS Backend (Port 3000)                     │    │
│  │                                                       │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │     Controllers                             │    │    │
│  │  │  - CurrencyController                       │    │    │
│  │  │    GET /api/currency/currencies             │    │    │
│  │  │    GET /api/currency/latest                 │    │    │
│  │  │    GET /api/currency/historical             │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  │                           │                           │    │
│  │                           ▼                           │    │
│  │  ┌─────────────────────────────────────────────┐    │    │
│  │  │     Services                                │    │    │
│  │  │  - CurrencyService                          │    │    │
│  │  │    • API Key Management                     │    │    │
│  │  │    • Request Forwarding                     │    │    │
│  │  │    • Error Handling                         │    │    │
│  │  └─────────────────────────────────────────────┘    │    │
│  └───────────────────────────────────────────────────────┘    │
│                           │                                    │
│                  Deployed on Render/Railway                    │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS + API Key
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                  FreeCurrencyAPI                                │
│                  api.freecurrencyapi.com                        │
│                                                                 │
│  Endpoints:                                                     │
│  • GET /v1/currencies                                           │
│  • GET /v1/latest?apikey=xxx&base_currency=USD                 │
│  • GET /v1/historical?apikey=xxx&date=2024-01-01              │
│                                                                 │
│  Rate Limits: 300 requests/month (Free Tier)                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                  Browser localStorage                           │
│                                                                 │
│  Stores:                                                        │
│  • Conversion History (last 50 conversions)                     │
│  • Persists across page reloads                                │
│  • Cleared only manually or by user                            │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Currency Conversion Flow

```
User Input (Amount, From, To)
        ↓
Angular Component (Signals)
        ↓
CurrencyService.getLatestRates()
        ↓
HTTP Request to Backend
        ↓
NestJS Controller
        ↓
CurrencyService (Backend)
        ↓
HTTP Request to FreeCurrencyAPI (with API Key)
        ↓
Response with Exchange Rates
        ↓
Backend processes & returns
        ↓
Frontend receives data
        ↓
Calculate Result (Amount × Rate)
        ↓
Update UI (Signals trigger re-render)
        ↓
Save to localStorage
        ↓
Update History Display
```

### 2. Historical Conversion Flow

```
User Selects Date
        ↓
Angular Component validates date
        ↓
CurrencyService.getHistoricalRates(date)
        ↓
Backend /api/currency/historical?date=YYYY-MM-DD
        ↓
FreeCurrencyAPI /v1/historical
        ↓
Returns rates for that specific date
        ↓
Calculate using historical rate
        ↓
Mark conversion as historical
        ↓
Save to localStorage with flag
        ↓
Display with history badge
```

## Component Structure

```
AppComponent (Root)
    │
    └── CurrencyConverterComponent
            │
            ├── Date Picker (MatDatepicker)
            │
            ├── Amount Input (NumberOnlyDirective)
            │
            ├── From Currency Dropdown (MatSelect)
            │
            ├── Swap Button (MatButton)
            │
            ├── To Currency Dropdown (MatSelect)
            │
            ├── Convert Button (MatButton + Spinner)
            │
            ├── Result Card (MatCard)
            │
            └── History Section
                    │
                    └── History Items (ngFor)
```

## State Management (Signals)

```typescript
// Component State
currencies = signal<Currency[]>([])       // Available currencies
fromCurrency = signal<string>('USD')      // Source currency
toCurrency = signal<string>('EUR')        // Target currency
amount = signal<number>(1)                // Amount to convert
result = signal<number | null>(null)      // Conversion result
loading = signal<boolean>(false)          // Loading state
selectedDate = signal<Date | null>(null)  // Historical date
conversionHistory = signal<History[]>([]) // Past conversions

// Computed Signals
canConvert = computed(() =>               // Enable/disable convert
  amount() > 0 && 
  fromCurrency() !== '' && 
  toCurrency() !== ''
)

isHistoricalMode = computed(() =>         // Historical flag
  selectedDate() !== null
)
```

## API Endpoints

### Backend API

```
Base URL: http://localhost:3000/api (dev)
          https://your-backend.onrender.com/api (prod)

GET /currency/currencies
    Returns: { data: { "USD": "US Dollar", ... } }

GET /currency/latest?base_currency=USD&currencies=EUR
    Returns: { data: { "EUR": { code: "EUR", value: 0.85 } } }

GET /currency/historical?date=2024-01-01&base_currency=USD&currencies=EUR
    Returns: { data: { "2024-01-01": { "EUR": { code: "EUR", value: 0.85 } } } }
```

### FreeCurrencyAPI

```
Base URL: https://api.freecurrencyapi.com/v1

GET /currencies?apikey=xxx
GET /latest?apikey=xxx&base_currency=USD&currencies=EUR
GET /historical?apikey=xxx&date=2024-01-01&base_currency=USD
```

## Security Layers

```
┌──────────────────────────────────────┐
│  Frontend (Public)                   │
│  • No API keys                       │
│  • Input validation                  │
│  • Type safety                       │
└──────────────────────────────────────┘
              ↓
┌──────────────────────────────────────┐
│  Backend (Server-Side)               │
│  • API key secured                   │
│  • CORS protection                   │
│  • Request validation                │
│  • Error sanitization                │
└──────────────────────────────────────┘
              ↓
┌──────────────────────────────────────┐
│  FreeCurrencyAPI                     │
│  • Rate limiting                     │
│  • Authentication                    │
└──────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    GitHub Repository                        │
│                    (Source Control)                         │
└─────────────────────────────────────────────────────────────┘
                │                           │
                │                           │
        Push to main                  Push to main
                │                           │
                ▼                           ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│     Netlify              │    │     Render.com           │
│  (Frontend Deploy)       │    │  (Backend Deploy)        │
│                          │    │                          │
│  • Auto-build on push    │    │  • Auto-build on push    │
│  • CDN distribution      │    │  • Environment vars      │
│  • HTTPS enabled         │    │  • Auto-scaling          │
│  • Custom domain         │    │  • Health checks         │
└──────────────────────────┘    └──────────────────────────┘
                │                           │
                │                           │
                ▼                           ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│  Production Frontend     │────│  Production Backend      │
│  https://app.netlify.app │    │  https://app.render.com  │
└──────────────────────────┘    └──────────────────────────┘
```

## Technology Stack Summary

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend Stack                         │
│                                                             │
│  Framework:        Angular 19                               │
│  State:            Signals (reactive)                       │
│  UI Library:       Angular Material                         │
│  Language:         TypeScript 5.6                           │
│  Styling:          SCSS + Material Theme                    │
│  HTTP Client:      HttpClient (RxJS)                        │
│  Build Tool:       Angular CLI                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      Backend Stack                          │
│                                                             │
│  Framework:        NestJS 10                                │
│  Language:         TypeScript 5.3                           │
│  HTTP Server:      Express                                  │
│  HTTP Client:      Axios                                    │
│  Config:           @nestjs/config                           │
│  Build Tool:       NestJS CLI                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    External Services                        │
│                                                             │
│  API:              FreeCurrencyAPI                          │
│  Frontend Host:    Netlify                                  │
│  Backend Host:     Render / Railway                         │
│  Source Control:   GitHub                                   │
│  CI/CD:            GitHub Actions                           │
└─────────────────────────────────────────────────────────────┘
```

This architecture ensures:
✅ Separation of concerns
✅ Secure API key management
✅ Scalable deployment
✅ Easy maintenance
✅ Good performance
✅ Mobile-first design
