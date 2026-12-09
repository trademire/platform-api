import { PlatformApiClient } from '../client';
import { ListFilters, PlatformApiResponse } from '../types';

export class MacroCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List supported macro types and their parameters
  async listTypes(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/macro/types');
  }

  // List macro values for the given macroType (latest per country)
  async listValues(
    macroType: string,
    options?: {
      sorting?: ListFilters['sorting'];
      pagination?: ListFilters['pagination'];
    },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/macro/values/' + encodeURIComponent(macroType),
      {
        sorting: options?.sorting,
        pagination: options?.pagination,
      },
    );
  }

  // Get the latest macro value for a single country (bondYield additionally requires maturity)
  async getValue(
    macroType: string,
    country: string,
    maturity?: string,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/macro/value/' + encodeURIComponent(macroType),
      { country: country, maturity: maturity },
    );
  }

  // Get OHLC bars for the macro value
  async getOhlc(
    macroType: string,
    country: string,
    options?: { interval?: string; tOldest?: number; tNewest?: number },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/macro/ohlc/' + encodeURIComponent(macroType),
      {
        country: country,
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // List platform computed indexes with optional filtering, sorting, and pagination
  async listIndexes(filters?: ListFilters): Promise<PlatformApiResponse> {
    return this.client.request('/macro/indexes/list', {
      filtering: filters?.filtering,
      sorting: filters?.sorting,
      pagination: filters?.pagination,
    });
  }

  // Get a single platform index by its key
  async getIndex(indexKey: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/macro/index/' + encodeURIComponent(indexKey),
    );
  }

  // Get OHLC candle series for the index value
  async getIndexOhlc(
    indexKey: string,
    options?: { interval?: string; tOldest?: number; tNewest?: number },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/macro/index/' + encodeURIComponent(indexKey) + '/ohlc',
      {
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/macro/help');
  }
}
