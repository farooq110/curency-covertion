import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { NumberOnlyDirective } from '../../directives/number-only.directive';
import { CurrencyService } from '../../services/currency.service';
import { StorageService } from '../../services/storage.service';
import { ConversionHistory, CurrencyData } from '../../models/currency.model';

@Component({
  selector: 'app-currency-converter',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDividerModule,
    NumberOnlyDirective
  ],
  templateUrl: './currency-converter.component.html',
  styleUrls: ['./currency-converter.component.scss']
})
export class CurrencyConverterComponent implements OnInit {
  private currencyService = inject(CurrencyService);
  private storageService = inject(StorageService);

  // Signals
  currencies = signal<{ code: string; name: string }[]>([]);
  fromCurrency = signal<string>('USD');
  toCurrency = signal<string>('EUR');
  amount = signal<number>(1);
  result = signal<number | null>(null);
  loading = signal<boolean>(false);
  selectedDate = signal<Date | null>(null);
  conversionHistory = signal<ConversionHistory[]>([]);
  maxDate = signal<Date>(new Date());

  // Computed signals
  canConvert = computed(() => {
    return this.amount() > 0 && 
           this.fromCurrency() !== '' && 
           this.toCurrency() !== '';
  });

  isHistoricalMode = computed(() => this.selectedDate() !== null);

  ngOnInit() {
    this.loadCurrencies();
    this.loadHistory();
  }

  loadCurrencies() {
    this.loading.set(true);
    this.currencyService.getCurrencies().subscribe({
      next: (response) => {
        const currencyList = Object.entries(response.data).map(([code, name]) => ({
          code,
          name: `${code} - ${name}`
        }));
        this.currencies.set(currencyList);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading currencies:', error);
        this.loading.set(false);
      }
    });
  }

  loadHistory() {
    this.conversionHistory.set(this.storageService.getHistory());
  }

  swapCurrencies() {
    const temp = this.fromCurrency();
    this.fromCurrency.set(this.toCurrency());
    this.toCurrency.set(temp);
    
    if (this.result() !== null) {
      this.convert();
    }
  }

  convert() {
    if (!this.canConvert()) return;

    this.loading.set(true);
    const date = this.selectedDate();
    
    const conversionObservable = date
      ? this.currencyService.getHistoricalRates(
          this.formatDate(date),
          this.fromCurrency(),
          this.toCurrency()
        )
      : this.currencyService.getLatestRates(
          this.fromCurrency(),
          this.toCurrency()
        );

    conversionObservable.subscribe({
      next: (response) => {
        const rate = this.extractRate(response.data, date);
        const convertedAmount = this.amount() * rate;
        
        this.result.set(convertedAmount);
        
        // Save to history
        const conversion: ConversionHistory = {
          id: Date.now().toString(),
          fromCurrency: this.fromCurrency(),
          toCurrency: this.toCurrency(),
          amount: this.amount(),
          result: convertedAmount,
          rate: rate,
          date: date ? this.formatDate(date) : new Date().toLocaleDateString(),
          timestamp: Date.now(),
          isHistorical: date !== null
        };
        
        this.storageService.saveConversion(conversion);
        this.loadHistory();
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Conversion error:', error);
        this.loading.set(false);
      }
    });
  }

  private extractRate(data: CurrencyData | { [date: string]: CurrencyData }, selectedDate: Date | null): number {
    if (selectedDate) {
      // Historical data format
      const dateKey = Object.keys(data)[0];
      const rates = (data as { [date: string]: CurrencyData })[dateKey];
      return rates[this.toCurrency()].value;
    } else {
      // Latest data format
      return (data as CurrencyData)[this.toCurrency()].value;
    }
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  clearHistory() {
    this.storageService.clearHistory();
    this.loadHistory();
  }

  formatDateTime(timestamp: number): string {
    return new Date(timestamp).toLocaleString();
  }

  onDateChange(date: Date | null) {
    this.selectedDate.set(date);
    if (this.result() !== null) {
      this.convert();
    }
  }

  clearDate() {
    this.selectedDate.set(null);
    if (this.result() !== null) {
      this.convert();
    }
  }
}
