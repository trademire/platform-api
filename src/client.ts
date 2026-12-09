import { signRequest, canonicalize } from './signer';
import {
  PlatformApiClientConfig,
  PlatformApiResponse,
  ListFilters,
  PrivateEndpointOptions,
  ActionRequest,
} from './types';
import { AssetsCategory } from './categories/assets';
import { MarketsCategory } from './categories/markets';
import { ExchangesCategory } from './categories/exchanges';
import { ChainsCategory } from './categories/chains';
import { MacroCategory } from './categories/macro';
import { VaultsCategory } from './categories/vaults';
import { StrategiesCategory } from './categories/strategies';
import { NodesCategory } from './categories/nodes';
import { ServersCategory } from './categories/servers';
import { TradingCategory } from './categories/trading';
import { PoolsCategory } from './categories/pools';

const defaultTimeoutMs = 30000;
const defaultApiVersion = 'v1';
const defaultAddressStyle = 'short';

export class PlatformApiClient {
  // Configuration
  config: PlatformApiClientConfig;

  // Category accessors
  assets: AssetsCategory;
  markets: MarketsCategory;
  exchanges: ExchangesCategory;
  chains: ChainsCategory;
  macro: MacroCategory;
  vaults: VaultsCategory;
  strategies: StrategiesCategory;
  nodes: NodesCategory;
  servers: ServersCategory;
  trading: TradingCategory;
  pools: PoolsCategory;

  constructor(config: PlatformApiClientConfig) {
    // Store configuration
    this.config = config;

    // Initialize category accessors
    this.assets = new AssetsCategory(this);
    this.markets = new MarketsCategory(this);
    this.exchanges = new ExchangesCategory(this);
    this.chains = new ChainsCategory(this);
    this.macro = new MacroCategory(this);
    this.vaults = new VaultsCategory(this);
    this.strategies = new StrategiesCategory(this);
    this.nodes = new NodesCategory(this);
    this.servers = new ServersCategory(this);
    this.trading = new TradingCategory(this);
    this.pools = new PoolsCategory(this);
  }

  // Resolves the pool key from per-call override or default config
  resolvePoolKey(overridePoolKey?: string): string | undefined {
    return overridePoolKey || this.config.poolKey;
  }

  // Sends an authenticated request to a platform API endpoint with the given
  // verb. Reads travel as POST, writes as PUT, and help maps as GET.
  async send(
    method: string,
    path: string,
    body: any = {},
  ): Promise<PlatformApiResponse> {
    // The routing key is implicitly the caller's apiKey; the server validates this
    // binding so the same caller pins to one cache shard. The short address puts
    // the version in front of that key, the feature address puts it behind.
    let apiVersion = this.config.apiVersion || defaultApiVersion;
    let addressStyle = this.config.addressStyle || defaultAddressStyle;
    let baseRoot = this.config.baseUrl.replace(/\/+$/, '');
    let url =
      addressStyle === 'feature'
        ? baseRoot + '/' + this.config.apiKey + '/' + apiVersion + path
        : baseRoot + '/' + apiVersion + '/' + this.config.apiKey + path;

    // Serialize body with sorted keys so the byte sequence the server hashes
    // matches the one we hash here, regardless of property insertion order.
    // A body-less read still signs the canonical form of an empty object.
    let bodyStr = canonicalize(body);

    // Compute authentication headers
    let authHeaders = signRequest(
      this.config.apiKey,
      this.config.apiSecret,
      bodyStr,
    );

    // Build request options
    let timeoutMs = this.config.timeoutMs || defaultTimeoutMs;
    let controller = new AbortController();
    let timeoutHandle = setTimeout(() => controller.abort(), timeoutMs);

    try {
      // Perform HTTP request - a read sent with the GET verb carries no body
      let response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: method === 'GET' ? undefined : bodyStr,
        signal: controller.signal,
      });

      // Parse response
      let data = (await response.json()) as any;

      // Return
      return data;
    } catch (err: any) {
      // Handle abort/timeout
      if (err.name === 'AbortError') {
        return { success: false, message: 'Request timed out' };
      }

      // Handle network errors
      return {
        success: false,
        message: 'Network error: ' + (err.message || 'unknown'),
      };
    } finally {
      clearTimeout(timeoutHandle);
    }
  }

  // Sends an authenticated read request - the verb every read route answers
  async request(path: string, body: any = {}): Promise<PlatformApiResponse> {
    return this.send('POST', path, body);
  }

  /*
    Sends an authenticated write request. Every endpoint that stores something -
    a runtime profile, a directive value, a batch of actions - is published under
    this verb, matching what the rest of the platform does for writes.
  */
  async requestPut(path: string, body: any = {}): Promise<PlatformApiResponse> {
    return this.send('PUT', path, body);
  }

  // Sends an authenticated HTTP GET request. Help endpoints only accept the
  // GET verb, and every body-less read route accepts it too.
  async requestGet(path: string): Promise<PlatformApiResponse> {
    return this.send('GET', path);
  }
}
