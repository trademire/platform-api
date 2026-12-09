import { PlatformApiClient } from '../client';
import { ListFilters, PlatformApiResponse } from '../types';

export class ChainsCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // List all chains with unified listing data
  async list(filters?: ListFilters): Promise<PlatformApiResponse> {
    return this.client.request('/chains/list', {
      filtering: filters?.filtering,
      sorting: filters?.sorting,
      pagination: filters?.pagination,
    });
  }

  // Get a single chain by its chain ID
  async get(chainId: string | number): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' + encodeURIComponent(String(chainId)),
    );
  }

  // Get chain profile (description, urls, tags, ratings)
  async getProfile(chainId: string | number): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' + encodeURIComponent(String(chainId)) + '/profile',
    );
  }

  // List gas prices across all supported chains
  async listGasPrices(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/chains/gas-prices/list');
  }

  // Get gas price for a specific chain
  async getGasPrice(chainId: string | number): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' + encodeURIComponent(String(chainId)) + '/gas-price',
    );
  }

  // Get OHLC candle series for the chain gas price
  async getGasOhlc(
    chainId: string | number,
    options?: { interval?: string; tOldest?: number; tNewest?: number },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/chain/' + encodeURIComponent(String(chainId)) + '/gas-ohlc',
      {
        interval: options?.interval,
        tOldest: options?.tOldest,
        tNewest: options?.tNewest,
      },
    );
  }

  // List tokens on a specific chain
  async listTokens(
    chainId: string | number,
    filters?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/chain/' + encodeURIComponent(String(chainId)) + '/tokens',
      {
        filtering: filters?.filtering,
        sorting: filters?.sorting,
        pagination: filters?.pagination,
      },
    );
  }

  // Get detailed info for a specific token on a chain
  async getToken(
    chainId: string | number,
    tokenAddress: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' +
        encodeURIComponent(String(chainId)) +
        '/token/' +
        encodeURIComponent(tokenAddress),
    );
  }

  // List holders of a specific token
  async listTokenHolders(
    chainId: string | number,
    tokenAddress: string,
    options?: { pagination?: ListFilters['pagination'] },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/chain/' +
        encodeURIComponent(String(chainId)) +
        '/token/' +
        encodeURIComponent(tokenAddress) +
        '/holders',
      { pagination: options?.pagination },
    );
  }

  // Get details for a specific token holder
  async getTokenHolder(
    chainId: string | number,
    tokenAddress: string,
    holderAddress: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' +
        encodeURIComponent(String(chainId)) +
        '/token/' +
        encodeURIComponent(tokenAddress) +
        '/holder/' +
        encodeURIComponent(holderAddress),
    );
  }

  // List transfers of a specific token
  async listTokenTransfers(
    chainId: string | number,
    tokenAddress: string,
    options?: { pagination?: ListFilters['pagination'] },
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/chain/' +
        encodeURIComponent(String(chainId)) +
        '/token/' +
        encodeURIComponent(tokenAddress) +
        '/transfers',
      { pagination: options?.pagination },
    );
  }

  // Get details for a specific token transfer
  async getTokenTransfer(
    chainId: string | number,
    tokenAddress: string,
    txHash: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' +
        encodeURIComponent(String(chainId)) +
        '/token/' +
        encodeURIComponent(tokenAddress) +
        '/transfer/' +
        encodeURIComponent(txHash),
    );
  }

  // Get portfolio balance for a wallet on a chain
  async getWalletPortfolio(
    chainId: string | number,
    walletAddress: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' +
        encodeURIComponent(String(chainId)) +
        '/wallet/' +
        encodeURIComponent(walletAddress) +
        '/portfolio',
    );
  }

  // Get balance for a specific token in a wallet
  async getWalletBalance(
    chainId: string | number,
    walletAddress: string,
    tokenAddress: string,
  ): Promise<PlatformApiResponse> {
    return this.client.requestGet(
      '/chain/' +
        encodeURIComponent(String(chainId)) +
        '/wallet/' +
        encodeURIComponent(walletAddress) +
        '/balance/' +
        encodeURIComponent(tokenAddress),
    );
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/chains/help');
  }
}
