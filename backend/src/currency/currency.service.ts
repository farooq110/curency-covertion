import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class CurrencyService {
  private readonly apiKey = '4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2';
  private readonly baseUrl = 'https://api.freecurrencyapi.com/v1';

  // Hardcoded list of currencies supported by the free plan
  private readonly supportedCurrencies = {
    EUR: 'Euro',
    USD: 'US Dollar',
    JPY: 'Japanese Yen',
    BGN: 'Bulgarian Lev',
    CZK: 'Czech Koruna',
    DKK: 'Danish Krone',
    GBP: 'British Pound',
    HUF: 'Hungarian Forint',
    PLN: 'Polish Zloty',
    RON: 'Romanian Leu',
    SEK: 'Swedish Krona',
    CHF: 'Swiss Franc',
    ISK: 'Icelandic Krona',
    NOK: 'Norwegian Krone',
    TRY: 'Turkish Lira',
    AUD: 'Australian Dollar',
    BRL: 'Brazilian Real',
    CAD: 'Canadian Dollar',
    CNY: 'Chinese Yuan',
    HKD: 'Hong Kong Dollar',
    IDR: 'Indonesian Rupiah',
    INR: 'Indian Rupee',
    KRW: 'South Korean Won',
    MXN: 'Mexican Peso',
    MYR: 'Malaysian Ringgit',
    NZD: 'New Zealand Dollar',
    PHP: 'Philippine Peso',
    SGD: 'Singapore Dollar',
    THB: 'Thai Baht',
    ZAR: 'South African Rand',
  };

  async getCurrencies() {
    return {
      data: this.supportedCurrencies,
    };
  }

  async getLatestRates(baseCurrency?: string, currencies?: string) {
    try {
      const params: any = {
        apikey: this.apiKey,
      };

      if (baseCurrency) {
        params.base_currency = baseCurrency;
      }

      if (currencies) {
        params.currencies = currencies;
      }

      const response = await axios.get(`${this.baseUrl}/latest`, { params });
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new HttpException(
          error.response.data.message || 'Failed to fetch latest rates',
          error.response.status,
        );
      }
      throw new HttpException(
        'Failed to fetch latest rates',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getHistoricalRates(date: string, baseCurrency?: string, currencies?: string) {
    try {
      const params: any = {
        apikey: this.apiKey,
        date: date,
      };

      if (baseCurrency) {
        params.base_currency = baseCurrency;
      }

      if (currencies) {
        params.currencies = currencies;
      }

      const response = await axios.get(`${this.baseUrl}/historical`, { params });
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new HttpException(
          error.response.data.message || 'Failed to fetch historical rates',
          error.response.status,
        );
      }
      throw new HttpException(
        'Failed to fetch historical rates',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
