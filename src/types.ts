// Client configuration options
export interface PlatformApiClientConfig {
  // Base URL of the platform API, without the version (e.g. https://trademire.ai/api)
  baseUrl: string;

  // Version segment carried by the address (default: v1)
  apiVersion?: string;

  /* Which published address to call. The short one takes a base URL without the
     feature segment (https://trademire.ai/api), the feature one takes it with
     (https://trademire.ai/api/platform-api). Default: short. */
  addressStyle?: 'short' | 'feature';

  // Public API key
  apiKey: string;

  // Secret key for HMAC signing (never transmitted over the wire)
  apiSecret: string;

  // Default pool key for private endpoints (optional, can be overridden per call)
  poolKey?: string;

  // Request timeout in milliseconds (default: 30000)
  timeoutMs?: number;
}

// Common filters for list endpoints
export interface ListFilters {
  // A word to search for, and on a list whose help entry names a names filter, up to 100 exact names of the rows wanted.
  // The answer is paged, 10 rows unless asked: pass pagination { page: 1, limit: 100 } for every named row, and read page 2 when totalPages says so, as one name can match several rows of a venue list.
  filtering?: {
    term?: string;
    pairIn?: string[];
    symbolIn?: string[];
    assetKeyIn?: string[];
    marketKeyIn?: string[];

    // Orders, balances and positions of parked vaults too, left out otherwise
    showParkedItems?: boolean;
  };
  sorting?: {
    by?: string;
    direction?: 'asc' | 'desc';
  };
  pagination?: {
    page?: number;
    limit?: number;
  };
}

// Common response wrapper from the platform API
export interface PlatformApiResponse {
  success: boolean;
  message?: string;
  [key: string]: any;
}

// Options for private endpoints that may override the default pool key
export interface PrivateEndpointOptions extends ListFilters {
  poolKey?: string;
}

// Options for a private list that pages but takes no filter or sort
export interface PagedEndpointOptions {
  poolKey?: string;
  pagination?: ListFilters['pagination'];
}

// Batch action request body
export interface ActionRequest {
  items: { [itemId: string]: any };
  poolKey?: string;
}

// Batch action response
export interface ActionResponse extends PlatformApiResponse {
  items?: { [itemId: string]: any };
}
