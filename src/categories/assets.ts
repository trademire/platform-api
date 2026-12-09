import { PlatformApiClient } from '../client';
import { ListFilters, PlatformApiResponse } from '../types';

export class AssetsCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List assets with optional filtering, sorting, and pagination
  async list(filters?: ListFilters): Promise<PlatformApiResponse> {
    return this.client.request('/assets/list', {
      filtering: filters?.filtering,
      sorting: filters?.sorting,
      pagination: filters?.pagination,
    });
  }

  // Get a single asset by its symbol
  async get(symbol: string): Promise<PlatformApiResponse> {
    return this.client.requestGet('/asset/' + encodeURIComponent(symbol));
  }

  // Get asset profile details (description, urls, tags, ratings)
  async getProfile(symbol: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/asset/' + encodeURIComponent(symbol) + '/profile',
    );
  }

  // Get OHLC bars for an asset
  async getOhlc(
    symbol: string,
    options?: { interval?: string; tOldest?: number; tNewest?: number },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/asset/' + encodeURIComponent(symbol) + '/ohlc',
      {
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // Get every computed technical indicator of an asset
  async indicators(
    symbol: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/asset/' + encodeURIComponent(symbol) + '/indicators',
      {
        interval: options?.interval,
      },
    );
  }

  // Get one computed technical indicator of an asset
  async indicator(
    symbol: string,
    indicatorKey: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/asset/' +
        encodeURIComponent(symbol) +
        '/indicator/' +
        encodeURIComponent(indicatorKey),
      {
        interval: options?.interval,
      },
    );
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/assets/help');
  }
}
