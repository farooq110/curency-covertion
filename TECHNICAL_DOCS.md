# Currency Converter - Technical Documentation

## Architecture Overview

This is a full-stack currency converter application with:
- **Frontend**: Angular 19 (Standalone Components + Signals)
- **Backend**: NestJS (REST API)
- **API**: FreeCurrencyAPI for exchange rates
- **Storage**: Browser localStorage for conversion history

## Project Structure

```
currency-converter-app/
├── backend/                      # NestJS Backend
│   ├── src/
│   │   ├── currency/            # Currency module
│   │   │   ├── currency.controller.ts
│   │   │   ├── currency.service.ts
│   │   │   └── currency.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                     # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   └── currency-converter/
│   │   │   │       ├── currency-converter.component.ts
│   │   │   │       ├── currency-converter.component.html
│   │   │   │       └── currency-converter.component.scss
│   │   │   ├── services/
│   │   │   │   ├── currency.service.ts
│   │   │   │   └── storage.service.ts
│   │   │   ├── models/
│   │   │   │   └── currency.model.ts
│   │   │   ├── directives/
│   │   │   │   └── number-only.directive.ts
│   │   │   └── app.component.ts
│   │   ├── environments/
│   │   │   ├── environment.ts
│   │   │   └── environment.prod.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.scss
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
│
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI/CD
├── netlify.toml                 # Netlify deployment config
├── README.md
├── SETUP.md
└── BACKEND_DEPLOYMENT.md
```

## Technology Stack

### Frontend
- **Angular 19**: Latest version with standalone components
- **Signals**: New reactive primitive for state management
- **Angular Material**: UI component library
- **RxJS**: Reactive extensions for asynchronous operations
- **TypeScript**: Type-safe JavaScript
- **SCSS**: Enhanced CSS with variables and nesting

### Backend
- **NestJS**: Progressive Node.js framework
- **TypeScript**: Type-safe development
- **Axios**: HTTP client for API requests
- **Express**: Underlying HTTP server

## Key Features Implementation

### 1. Real-time Currency Conversion
- Uses FreeCurrencyAPI `/latest` endpoint
- Dynamic currency selection from API
- Automatic rate calculation

### 2. Historical Exchange Rates
- Date picker for selecting past dates
- Uses FreeCurrencyAPI `/historical` endpoint
- Visual indicator for historical conversions

### 3. Conversion History
- Stored in browser localStorage
- Persists across page reloads
- Shows date, time, rate, and currencies
- Clear history functionality
- Limited to 50 most recent conversions

### 4. Mobile-First Design
- Responsive breakpoints at 768px and 480px
- Touch-friendly UI elements
- Optimized spacing for small screens
- Vertical layout on mobile

### 5. Loading States
- Material spinner during API calls
- Disabled buttons during loading
- Visual feedback for all async operations

## API Integration

### Backend Endpoints

**GET /api/currency/currencies**
- Returns list of available currencies
- Response: `{ data: { "USD": "US Dollar", ... } }`

**GET /api/currency/latest**
- Query params: `base_currency`, `currencies`
- Returns latest exchange rates
- Response: `{ data: { "EUR": { code: "EUR", value: 0.85 } } }`

**GET /api/currency/historical**
- Query params: `date`, `base_currency`, `currencies`
- Returns historical exchange rates
- Response: `{ data: { "2024-01-01": { "EUR": { code: "EUR", value: 0.85 } } } }`

### FreeCurrencyAPI
- Base URL: `https://api.freecurrencyapi.com/v1`
- Authentication: API key in query params
- Rate limits: 300 requests/month (free tier)
- Historical data: Available from 1999

## Angular Signals Implementation

### Why Signals?
- More efficient change detection
- Simplified state management
- Better performance
- Cleaner code

### Signal Usage Examples

```typescript
// Declaring signals
currencies = signal<Currency[]>([]);
loading = signal<boolean>(false);
amount = signal<number>(1);

// Reading signal values
if (this.loading()) {
  // Do something
}

// Setting signal values
this.loading.set(true);
this.amount.set(100);

// Computed signals
canConvert = computed(() => 
  this.amount() > 0 && 
  this.fromCurrency() !== '' && 
  this.toCurrency() !== ''
);
```

## Custom Directives

### NumberOnlyDirective
- Restricts input to numbers and decimal point
- Prevents multiple decimal points
- Allows clipboard operations (copy/paste)
- Blocks non-numeric keyboard input

```typescript
<input appNumberOnly [(ngModel)]="amount">
```

## State Management

### Local State (Signals)
- Component-level reactive state
- Currency selections
- Amount input
- Loading states
- Conversion results

### Persistent Storage (localStorage)
- Conversion history
- Survives page reloads
- No backend storage needed

## Deployment Strategy

### Frontend Deployment (Netlify)
1. Configure build settings in netlify.toml
2. Connect GitHub repository
3. Automatic deployments on push
4. Environment variables for production API URL

### Backend Deployment (Render/Railway/Heroku)
1. Deploy NestJS app to hosting platform
2. Set environment variables (API_KEY)
3. Configure CORS for frontend domain
4. Update frontend with backend URL

## Security Considerations

1. **API Key Protection**
   - Never exposed to frontend
   - Stored in backend environment variables
   - Backend acts as proxy

2. **CORS Configuration**
   - Whitelist frontend domains
   - Prevent unauthorized API access

3. **Input Validation**
   - Number-only directive for amount
   - Date validation for historical queries
   - Server-side validation in NestJS

## Performance Optimizations

1. **Standalone Components**
   - Smaller bundle size
   - Faster load times
   - Tree-shakeable

2. **Signals**
   - Efficient change detection
   - Minimal re-renders
   - Better performance than zones

3. **Material Components**
   - Optimized and tested
   - Accessible by default
   - Production-ready

## Testing Checklist

- [ ] Currency conversion works
- [ ] Historical date selection works
- [ ] History persists on reload
- [ ] Mobile responsive layout
- [ ] Loading indicators appear
- [ ] Error handling works
- [ ] API rate limits respected
- [ ] Cross-browser compatibility

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

1. **Free API Tier**
   - 300 requests/month
   - No real-time updates
   - End-of-day rates only

2. **Historical Data**
   - Available from 1999
   - Daily granularity only

3. **Browser Storage**
   - Limited to ~5-10MB
   - Cleared if user clears browser data

## Future Enhancements

- [ ] Real-time rate updates via WebSocket
- [ ] Multiple currency conversions simultaneously
- [ ] Rate charts and visualizations
- [ ] Export history to CSV
- [ ] User accounts for cloud sync
- [ ] PWA capabilities for offline use
- [ ] Currency rate alerts
- [ ] Favorite currency pairs

## Support & Maintenance

For issues or questions:
1. Check documentation
2. Review API documentation
3. Check browser console for errors
4. Verify backend is running
5. Check API rate limits

## License

MIT License - Feel free to use and modify
