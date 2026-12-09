import { PlatformApiClient } from '../client';
import { ListFilters, PlatformApiResponse } from '../types';

export class ExchangesCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List exchanges with optional filtering, sorting, and pagination
  async list(filters?: ListFilters): Promise<PlatformApiResponse> {
    return this.client.request('/exchanges/list', {
      filtering: filters?.filtering,
      sorting: filters?.sorting,
      pagination: filters?.pagination,
    });
  }

  // Get a single exchange by its key
  async get(exchangeKey: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/exchange/' + encodeURIComponent(exchangeKey),
    );
  }

  // List assets for a specific exchange
  async listAssets(
    exchangeKey: string,
    filters?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/assets/list',
      {
        filtering: filters?.filtering,
        sorting: filters?.sorting,
        pagination: filters?.pagination,
      },
    );
  }

  // Get a single asset for a specific exchange
  async getAsset(exchangeKey: string, assetKey: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/asset/' +
        encodeURIComponent(assetKey),
    );
  }

  // List markets for a specific exchange
  async listMarkets(
    exchangeKey: string,
    filters?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/markets/list',
      {
        filtering: filters?.filtering,
        sorting: filters?.sorting,
        pagination: filters?.pagination,
      },
    );
  }

  // Get a single market for a specific exchange
  async getMarket(
    exchangeKey: string,
    marketKey: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/market/' +
        encodeURIComponent(marketKey),
    );
  }

  // Get the profile of a single exchange
  async getProfile(exchangeKey: string): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/profile',
    );
  }

  // Get OHLC bars for an exchange (aggregated volume view)
  async getOhlc(
    exchangeKey: string,
    options?: { interval?: string; tOldest?: number; tNewest?: number },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/ohlc',
      {
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // List asset tickers for a specific exchange
  async listAssetsTickers(
    exchangeKey: string,
    filters?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/assets/tickers',
      {
        filtering: filters?.filtering,
        sorting: filters?.sorting,
        pagination: filters?.pagination,
      },
    );
  }

  // List asset limits for a specific exchange
  async listAssetsLimits(
    exchangeKey: string,
    filters?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/assets/limits',
      {
        filtering: filters?.filtering,
        sorting: filters?.sorting,
        pagination: filters?.pagination,
      },
    );
  }

  // Get the profile of a single asset on a specific exchange
  async getAssetProfile(
    exchangeKey: string,
    assetKey: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/asset/' +
        encodeURIComponent(assetKey) +
        '/profile',
    );
  }

  // Get OHLC bars for a single asset on a specific exchange
  async getAssetOhlc(
    exchangeKey: string,
    assetKey: string,
    options?: { interval?: string; tOldest?: number; tNewest?: number },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/asset/' +
        encodeURIComponent(assetKey) +
        '/ohlc',
      {
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // List market tickers for a specific exchange
  async listMarketsTickers(
    exchangeKey: string,
    filters?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/markets/tickers',
      {
        filtering: filters?.filtering,
        sorting: filters?.sorting,
        pagination: filters?.pagination,
      },
    );
  }

  // List market limits for a specific exchange
  async listMarketsLimits(
    exchangeKey: string,
    filters?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/markets/limits',
      {
        filtering: filters?.filtering,
        sorting: filters?.sorting,
        pagination: filters?.pagination,
      },
    );
  }

  // List OHLC bars across all markets of a specific exchange
  async getMarketsOhlc(
    exchangeKey: string,
    options?: {
      interval?: string;
      filtering?: ListFilters['filtering'];
      pagination?: ListFilters['pagination'];
    },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' + encodeURIComponent(exchangeKey) + '/markets/ohlc',
      {
        interval: options?.interval,
        filtering: options?.filtering,
        pagination: options?.pagination,
      },
    );
  }

  // Get the ticker of a single market on a specific exchange
  async getMarketTicker(
    exchangeKey: string,
    marketKey: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/market/' +
        encodeURIComponent(marketKey) +
        '/ticker',
    );
  }

  // Get the profile of a single market on a specific exchange
  async getMarketProfile(
    exchangeKey: string,
    marketKey: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/market/' +
        encodeURIComponent(marketKey) +
        '/profile',
    );
  }

  // Get OHLC bars for a single market on a specific exchange
  async getMarketOhlc(
    exchangeKey: string,
    marketKey: string,
    options?: { interval?: string; tOldest?: number; tNewest?: number },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/market/' +
        encodeURIComponent(marketKey) +
        '/ohlc',
      {
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // Get every computed technical indicator of an asset on one exchange
  async getAssetIndicators(
    exchangeKey: string,
    assetKey: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/asset/' +
        encodeURIComponent(assetKey) +
        '/indicators',
      {
        interval: options?.interval,
      },
    );
  }

  // Get one computed technical indicator of an asset on one exchange
  async getAssetIndicator(
    exchangeKey: string,
    assetKey: string,
    indicatorKey: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/asset/' +
        encodeURIComponent(assetKey) +
        '/indicator/' +
        encodeURIComponent(indicatorKey),
      {
        interval: options?.interval,
      },
    );
  }

  // Get every computed technical indicator of a market on one exchange
  async getMarketIndicators(
    exchangeKey: string,
    marketKey: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/market/' +
        encodeURIComponent(marketKey) +
        '/indicators',
      {
        interval: options?.interval,
      },
    );
  }

  // Get one computed technical indicator of a market on one exchange
  async getMarketIndicator(
    exchangeKey: string,
    marketKey: string,
    indicatorKey: string,
    options?: { interval?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/exchange/' +
        encodeURIComponent(exchangeKey) +
        '/market/' +
        encodeURIComponent(marketKey) +
        '/indicator/' +
        encodeURIComponent(indicatorKey),
      {
        interval: options?.interval,
      },
    );
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/exchanges/help');
  }
}
