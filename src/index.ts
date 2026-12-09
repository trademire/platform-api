// Main client
export { PlatformApiClient } from './client';

// Types
export {
  PlatformApiClientConfig,
  ListFilters,
  PlatformApiResponse,
  PrivateEndpointOptions,
  PagedEndpointOptions,
  ActionRequest,
  ActionResponse,
} from './types';

// Signer utilities (for advanced usage)
export { signRequest, canonicalize, formatNumber } from './signer';

// Category classes (for type references)
export { AssetsCategory } from './categories/assets';
export { MarketsCategory } from './categories/markets';
export { ExchangesCategory } from './categories/exchanges';
export { ChainsCategory } from './categories/chains';
export { MacroCategory } from './categories/macro';
export { VaultsCategory } from './categories/vaults';
export { StrategiesCategory } from './categories/strategies';
export { NodesCategory } from './categories/nodes';
export { ServersCategory } from './categories/servers';
export { TradingCategory } from './categories/trading';
export { PoolsCategory } from './categories/pools';
