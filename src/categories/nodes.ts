import { PlatformApiClient } from '../client';
import {
  PrivateEndpointOptions,
  PagedEndpointOptions,
  ActionRequest,
  ActionResponse,
  PlatformApiResponse,
} from '../types';

export class NodesCategory {
  // Reference to the parent client
  client: PlatformApiClient;

  // Action sub-accessor
  actions: NodesActions;

  constructor(client: PlatformApiClient) {
    this.client = client;
    this.actions = new NodesActions(client);
  }

  // List nodes with optional filtering, sorting, pagination, and pool key override
  async list(options?: PrivateEndpointOptions): Promise<PlatformApiResponse> {
    let poolKey = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request('/nodes/list', {
      poolKey: poolKey,
      filtering: options?.filtering,
      sorting: options?.sorting,
      pagination: options?.pagination,
    });
  }

  // Get a single node by its ID
  async get(nodeId: string, poolKey?: string): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request('/node/' + encodeURIComponent(nodeId), {
      poolKey: resolved,
    });
  }

  // Get the lean summary of a single node by its ID
  async getSummary(
    nodeId: string,
    poolKey?: string,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request(
      '/node/' + encodeURIComponent(nodeId) + '/summary',
      { poolKey: resolved },
    );
  }

  // Get the runtime profile (JSON plus hash) of a single node
  async getRuntimeProfile(
    nodeId: string,
    poolKey?: string,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(poolKey);
    return this.client.request(
      '/node/' + encodeURIComponent(nodeId) + '/runtime-profile',
      { poolKey: resolved },
    );
  }

  // List the start and stop trail the platform keeps for a node, newest first: each lifecycle request with who asked and through which door, and each status change the node reported with its cause - the last 100 of each
  async listStatusTrail(
    nodeId: string,
    options?: PagedEndpointOptions,
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(options?.poolKey);
    return this.client.request(
      '/node/' + encodeURIComponent(nodeId) + '/status-trail',
      { poolKey: resolved, pagination: options?.pagination },
    );
  }

  // Update the runtime profile of a single node (optimistic via expectedHash)
  async setRuntimeProfile(
    nodeId: string,
    profile: any,
    options?: { expectedHash?: string; poolKey?: string },
  ): Promise<PlatformApiResponse> {
    let resolved = this.client.resolvePoolKey(options?.poolKey);
    return this.client.requestPut(
      '/node/' + encodeURIComponent(nodeId) + '/runtime-profile/set',
      {
        poolKey: resolved,
        profile: profile,
        expectedHash: options?.expectedHash,
      },
    );
  }

  // Dispatch any action verb for a batch of nodes
  async action(
    action: string,
    request: ActionRequest,
  ): Promise<ActionResponse> {
    return this.actions.doAction(action, request);
  }

  // Get the help map describing all endpoints of this category
  async help(): Promise<PlatformApiResponse> {
    return this.client.requestGet('/nodes/help');
  }
}

class NodesActions {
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
    return this.client.requestPut('/nodes/actions/' + action, {
      poolKey: poolKey,
      items: request.items,
    }) as Promise<ActionResponse>;
  }

  // Deploy batch of nodes
  async deploy(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('deploy', request);
  }

  // Start batch of nodes
  async start(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('start', request);
  }

  // Pause batch of nodes
  async pause(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('pause', request);
  }

  // Stop batch of nodes
  async stop(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('stop', request);
  }

  // Undeploy batch of nodes
  async undeploy(request: ActionRequest): Promise<ActionResponse> {
    return this.doAction('undeploy', request);
  }
}
