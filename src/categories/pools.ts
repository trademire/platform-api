import { PlatformApiClient } from '../client';
import { ListFilters, PlatformApiResponse } from '../types';

/*
  Everything the calling key's own pool exposes. Directives are the controls a
  pool keeps for its strategies to read - a kill switch, a slider, a choice, or a
  set of named entries such as one instruction per asset. Reading one lets a
  strategy be steered without being redeployed.
*/

// Options for the value listing - the wanted directive keys beside the usual ones
export interface PoolDirectivesListOptions extends ListFilters {
  directiveKeys?: string[];
}

// One entry of a batch write - the value to store, plus what may guard it
export interface PoolDirectiveSetEntry {
  value: any;
  expectedHash?: string;
  note?: string;
}

export class PoolsCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  // Directive sub-accessor
  directives: PoolsDirectives;

  constructor(client: PlatformApiClient) {
    this.client = client;
    this.directives = new PoolsDirectives(client);
  }
}

/*
  A directive named on its own always means its current value, because that is
  what a caller asks for constantly. The design behind one is asked for through
  listDefs() and getDef().

  No method here takes a pool key. The platform resolves the pool strictly from
  the binding of the calling key and never honors one supplied by the caller.
*/
class PoolsDirectives {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/pool/help');
  }

  // Read the current value of every directive of the pool, or only of the ones
  // named. This is the endpoint a strategy polls.
  async list(options?: PoolDirectivesListOptions): Promise<PlatformApiResponse> {
    return this.client.request('/pool/directives/list', {
      directiveKeys: options?.directiveKeys,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }

  // Read how every directive of the pool is designed. A design changes very rarely.
  async listDefs(options?: ListFilters): Promise<PlatformApiResponse> {
    return this.client.request('/pool/directives/defs', {
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }

  // Read the current value of one directive
  async get(directiveKey: string): Promise<PlatformApiResponse> {
    return this.client.request(
      '/pool/directive/' + encodeURIComponent(directiveKey),
    );
  }

  // Read how one directive is designed
  async getDef(directiveKey: string): Promise<PlatformApiResponse> {
    return this.client.request(
      '/pool/directive/' + encodeURIComponent(directiveKey) + '/def',
    );
  }

  // List the recorded changes of one directive, newest first
  async listRevs(
    directiveKey: string,
    options?: ListFilters,
  ): Promise<PlatformApiResponse> {
    return this.client.request(
      '/pool/directive/' + encodeURIComponent(directiveKey) + '/revs',
      {
        filtering: options?.filtering,
        sorting: options?.sorting,
        pagination: options?.pagination,
      },
    );
  }

  // Store a new value for one directive. Quoting the hash that came with the value
  // you read turns a change made by somebody else into a reported conflict.
  async set(
    directiveKey: string,
    value: any,
    options?: { expectedHash?: string; note?: string },
  ): Promise<PlatformApiResponse> {
    return this.client.requestPut(
      '/pool/directive/' + encodeURIComponent(directiveKey) + '/set',
      {
        value: value,
        expectedHash: options?.expectedHash,
        note: options?.note,
      },
    );
  }

  // Store a new value for several directives in one call. One entry per directive key,
  // and each entry is an object carrying the value plus anything guarding it.
  async setMany(
    items: { [directiveKey: string]: PoolDirectiveSetEntry },
  ): Promise<PlatformApiResponse> {
    return this.client.requestPut('/pool/directives/set', {
      items: items,
    });
  }
}
