import { PlatformApiClient } from '../client';
import { PrivateEndpointOptions, PlatformApiResponse } from '../types';

export class TradingCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  // Sub-accessors for trading sub-categories
  orders: TradingOrders;
  trades: TradingTrades;
  positions: TradingPositions;
  balances: TradingBalances;
  transactions: TradingTransactions;

  constructor(client: PlatformApiClient) {
    this.client = client;
    this.orders = new TradingOrders(client);
    this.trades = new TradingTrades(client);
    this.positions = new TradingPositions(client);
    this.balances = new TradingBalances(client);
    this.transactions = new TradingTransactions(client);
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/trading/help');
  }
}

class TradingPositions {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List positions with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/positions/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }
}

class TradingOrders {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List orders with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/orders/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }

  // Get a single order by its ID
  async get(orderId: string, poolKey?: string): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request('/order/' + encodeURIComponent(orderId), {
      poolKey: resolved,
    });
  }
}

class TradingTrades {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List trades with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/trades/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }
}

class TradingBalances {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List balances with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/balances/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }
}

class TradingTransactions {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List transactions with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/transactions/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }
}
