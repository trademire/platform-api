import { PlatformApiClient } from '../client';
import { ListFilters, PlatformApiResponse } from '../types';

export class MarketsCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List markets with optional filtering, sorting, and pagination
  async list(filters?: ListFilters): Promise<PlatformApiResponse> {
    return this.client.request('/markets/list', {
      filtering: filters?.filtering,
      sorting: filters?.sorting,
      pagination: filters?.pagination,
    });
  }

  // Get a single market listing by pair (alias for getListing)
  async get(pair: string): Promise<PlatformApiResponse> {
    return this.getListing(pair);
  }

  // Get a single market listing by pair
  async getListing(pair: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/market/' + encodeURIComponent(pair) + '/listing',
    );
  }

  // Get a single market ticker by pair
  async getTicker(pair: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/market/' + encodeURIComponent(pair) + '/ticker',
    );
  }

  // Get ticker data for a pair across all exchanges
  async getTickerExchanges(pair: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/market/ticker/' + encodeURIComponent(pair) + '/exchanges',
    );
  }

  // Get sanitized limits and fees for a single market
  async getLimits(pair: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/market/' + encodeURIComponent(pair) + '/limits',
    );
  }

  // Get market profile (tags plus listing and activity metadata)
  async getProfile(pair: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/market/' + encodeURIComponent(pair) + '/profile',
    );
  }

  // Get OHLC bars for a market
  async getOhlc(
    pair: string,
    options?: {
      field?: string;
      interval?: string;
      tOldest?: number;
      tNewest?: number;
    },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/market/' + encodeURIComponent(pair) + '/ohlc',
      {
        field: options?.field,
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // Get the OHLC bars of many markets in one call, up to 100 pairs, one item per market the platform holds bars for
  async getOhlcMany(
    pairs: string[],
    options?: {
      field?: string;
      interval?: string;
      tOldest?: number;
      tNewest?: number;
    },
  ): Promise<PlatformApiResponse> {
    return this.client.request('/markets/ohlc', {
      filtering: { pairIn: pairs },
      field: options?.field,
      interval: options?.interval,
      tOldest: options?.tOldest,
      tNewest: options?.tNewest,
    });
  }

  // Get every computed technical indicator of a market
  async indicators(
    pair: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/market/' + encodeURIComponent(pair) + '/indicators',
      {
        interval: options?.interval,
      },
    );
  }

  // Get one computed technical indicator of a market
  async indicator(
    pair: string,
    indicatorKey: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/market/' +
        encodeURIComponent(pair) +
        '/indicator/' +
        encodeURIComponent(indicatorKey),
      {
        interval: options?.interval,
      },
    );
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/markets/help');
  }
}
