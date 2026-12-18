import { PlatformApiClient } from '../client';
import {
  PrivateEndpointOptions,
  PagedEndpointOptions,
  ActionRequest,
  ActionResponse,
  PlatformApiResponse,
} from '../types';

export class StrategiesCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  // Action sub-accessor
  actions: StrategiesActions;

  constructor(client: PlatformApiClient) {
    this.client = client;
    this.actions = new StrategiesActions(client);
  }

  // List strategies with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/strategies/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }

  // Get a single strategy by its ID
  async get(strategyId: string, poolKey?: string): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request('/strategy/' + encodeURIComponent(strategyId), {
      poolKey: resolved,
    });
  }

  // Get the lean summary of a single strategy by its ID
  async getSummary(
    strategyId: string,
    poolKey?: string,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request(
      '/strategy/' + encodeURIComponent(strategyId) + '/summary',
      { poolKey: resolved },
    );
  }

  // Get the runtime profile (JSON plus hash) of a single strategy
  async getRuntimeProfile(
    strategyId: string,
    poolKey?: string,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request(
      '/strategy/' + encodeURIComponent(strategyId) + '/runtime-profile',
      { poolKey: resolved },
    );
  }

  // List the issues the platform keeps for a strategy, newest first with a count of each level: warnings and errors a node reported, folded by what they say, kept 30 days after last seen, at most 100 - never the live console, which is not stored
  async listIssues(
    strategyId: string,
    options?: PagedEndpointOptions,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request(
      '/strategy/' + encodeURIComponent(strategyId) + '/issues',
      { poolKey: resolved, pagination: options?.pagination },
    );
  }

  // List the start and stop trail the platform keeps for a strategy, newest first: each lifecycle request with who asked and through which door, and each status change its node reported with its cause - the last 100 of each
  async listStatusTrail(
    strategyId: string,
    options?: PagedEndpointOptions,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request(
      '/strategy/' + encodeURIComponent(strategyId) + '/status-trail',
      { poolKey: resolved, pagination: options?.pagination },
    );
  }

  // Update the runtime profile of a single strategy (optimistic via expectedHash)
  async setRuntimeProfile(
    strategyId: string,
    profile: any,
    options?: { expectedHash?: string; poolKey?: string },
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(options?.poolKey);
    return this.client.requestPut(
      '/strategy/' + encodeURIComponent(strategyId) + '/runtime-profile/set',
      {
        poolKey: resolved,
        profile: profile,
        expectedHash: options?.expectedHash,
      },
    );
  }

  // Dispatch any action verb for a batch of strategies
  async action(
    action: string,
    request: ActionRequest,
  ): Promise<ActionResponse> {
    return this.actions.doAction(action, request);
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/strategies/help');
  }
}

class StrategiesActions {
  // Reference to the parent client
  client: PlatformApiClient;

  constructor(client: PlatformApiClient) {
    this.client = client;
  }

  // Shared action dispatcher
  async doAction(
    action: string,
    request: ActionRequest,
  ): Promise<ActionResponse> {
    let poolKey = this.client.resolvePoolKey(request.poolKey);
    return this.client.requestPut('/strategies/actions/' + action, {
      poolKey: poolKey,
      items: request.items,
    }) as Promise<ActionResponse>;
  }

  // Deploy batch of strategies
  async deploy(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('deploy', request);
  }

  // Start batch of strategies
  async start(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('start', request);
  }

  // Pause batch of strategies
  async pause(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('pause', request);
  }

  // Stop batch of strategies
  async stop(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('stop', request);
  }

  // Undeploy batch of strategies
  async undeploy(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('undeploy', request);
  }
}
