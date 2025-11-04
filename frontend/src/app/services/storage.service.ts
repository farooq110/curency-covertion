import { Injectable } from '@angular/core';
import { ConversionHistory } from '../models/currency.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly STORAGE_KEY = 'conversion_history';

  saveConversion(conversion: ConversionHistory): void {
    const history = this.getHistory();
    history.unshift(conversion);
    
    // Keep only the last 50 conversions
    if (history.length > 50) {
      history.splice(50);
    }
    
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(history));
  }

  getHistory(): ConversionHistory[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  clearHistory(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
