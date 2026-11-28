import type { APIRequestContext, APIResponse } from "@playwright/test";

export interface ApiRequestOptions {
  path: string;
  data?: unknown;
  headers?: Record<string, string>;
  params?: Record<string, string>;
}

export class BaseApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
  ) {}

  private url(path: string, params?: Record<string, string>): string {
    const url = new URL(path, `${this.baseUrl.replace(/\/$/, "")}/`);
    if (params) {
      for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    }
    return url.toString();
  }

  async get(options: ApiRequestOptions): Promise<APIResponse> {
    return this.request.get(this.url(options.path, options.params), {
      ...(options.headers ? { headers: options.headers } : {}),
    });
  }

  async post(options: ApiRequestOptions): Promise<APIResponse> {
    return this.request.post(this.url(options.path, options.params), {
      data: options.data,
      ...(options.headers ? { headers: options.headers } : {}),
    });
  }

  async put(options: ApiRequestOptions): Promise<APIResponse> {
    return this.request.put(this.url(options.path, options.params), {
      data: options.data,
      ...(options.headers ? { headers: options.headers } : {}),
    });
  }

  async delete(options: ApiRequestOptions): Promise<APIResponse> {
    return this.request.delete(this.url(options.path, options.params), {
      ...(options.headers ? { headers: options.headers } : {}),
    });
  }
}
