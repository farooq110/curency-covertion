import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, CurrenciesResponse } from '../models/currency.model';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getCurrencies(): Observable<CurrenciesResponse> {
    return this.http.get<CurrenciesResponse>(`${this.apiUrl}/currency/currencies`);
  }

  getLatestRates(baseCurrency: string, targetCurrency: string): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(
      `${this.apiUrl}/currency/latest?base_currency=${baseCurrency}&currencies=${targetCurrency}`
    );
  }

  getHistoricalRates(date: string, baseCurrency: string, targetCurrency: string): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(
      `${this.apiUrl}/currency/historical?date=${date}&base_currency=${baseCurrency}&currencies=${targetCurrency}`
    );
  }
}
