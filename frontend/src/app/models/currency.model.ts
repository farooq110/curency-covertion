export interface ConversionHistory {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  result: number;
  rate: number;
  date: string;
  timestamp: number;
  isHistorical: boolean;
}

export interface CurrencyData {
  [key: string]: {
    code: string;
    value: number;
  };
}

export interface ApiResponse {
  data: CurrencyData | { [date: string]: CurrencyData };
}

export interface CurrenciesResponse {
  data: { [key: string]: string };
}
