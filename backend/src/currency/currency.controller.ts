import { Controller, Get, Query, HttpException, HttpStatus } from '@nestjs/common';
import { CurrencyService } from './currency.service';

@Controller('currency')
export class CurrencyController {
  constructor(private readonly currencyService: CurrencyService) {}

  @Get('currencies')
  async getCurrencies() {
    try {
      return await this.currencyService.getCurrencies();
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch currencies',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('latest')
  async getLatestRates(
    @Query('base_currency') baseCurrency?: string,
    @Query('currencies') currencies?: string,
  ) {
    try {
      return await this.currencyService.getLatestRates(baseCurrency, currencies);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch latest rates',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('historical')
  async getHistoricalRates(
    @Query('date') date: string,
    @Query('base_currency') baseCurrency?: string,
    @Query('currencies') currencies?: string,
  ) {
    if (!date) {
      throw new HttpException(
        'Date parameter is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      return await this.currencyService.getHistoricalRates(date, baseCurrency, currencies);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch historical rates',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
