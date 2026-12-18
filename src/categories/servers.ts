import { PlatformApiClient } from '../client';
import {
  PrivateEndpointOptions,
  PagedEndpointOptions,
  ActionRequest,
  ActionResponse,
  PlatformApiResponse,
} from '../types';

export class ServersCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  // Action sub-accessor
  actions: ServersActions;

  constructor(client: PlatformApiClient) {
    this.client = client;
    this.actions = new ServersActions(client);
  }

  // List servers with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/servers/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }

  // Get a single server by its ID
  async get(serverId: string, poolKey?: string): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request('/server/' + encodeURIComponent(serverId), {
      poolKey: resolved,
    });
  }

  // Get the lean summary of a single server by its ID
  async getSummary(
    serverId: string,
    poolKey?: string,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request(
      '/server/' + encodeURIComponent(serverId) + '/summary',
      { poolKey: resolved },
    );
  }

  // Get the runtime profile (JSON plus hash) of a single server
  async getRuntimeProfile(
    serverId: string,
    poolKey?: string,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request(
      '/server/' + encodeURIComponent(serverId) + '/runtime-profile',
      { poolKey: resolved },
    );
  }

  // List the start and stop trail the platform keeps for a server, newest first: each lifecycle request with who asked and through which door, and each status change the server reported with its cause - the last 100 of each
  async listStatusTrail(
    serverId: string,
    options?: PagedEndpointOptions,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request(
      '/server/' + encodeURIComponent(serverId) + '/status-trail',
      { poolKey: resolved, pagination: options?.pagination },
    );
  }

  // Update the runtime profile of a single server (optimistic via expectedHash)
  async setRuntimeProfile(
    serverId: string,
    profile: any,
    options?: { expectedHash?: string; poolKey?: string },
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(options?.poolKey);
    return this.client.requestPut(
      '/server/' + encodeURIComponent(serverId) + '/runtime-profile/set',
      {
        poolKey: resolved,
        profile: profile,
        expectedHash: options?.expectedHash,
      },
    );
  }

  // Dispatch any action verb for a batch of servers
  async action(
    action: string,
    request: ActionRequest,
  ): Promise<ActionResponse> {
    return this.actions.doAction(action, request);
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/servers/help');
  }
}

class ServersActions {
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
    return this.client.requestPut('/servers/actions/' + action, {
      poolKey: poolKey,
      items: request.items,
    }) as Promise<ActionResponse>;
  }

  // Deploy batch of servers
  async deploy(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('deploy', request);
  }

  // Start batch of servers
  async start(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('start', request);
  }

  // Pause batch of servers
  async pause(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('pause', request);
  }

  // Stop batch of servers
  async stop(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('stop', request);
  }

  // Undeploy batch of servers
  async undeploy(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('undeploy', request);
  }
}
