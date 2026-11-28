import { test as base, type APIRequestContext } from "@playwright/test";
import { BaseApiClient } from "../../api/clients/base-api.client.js";
import { frameworkEnvironment } from "../../config/test-config.js";

export interface FrameworkFixtures {
  apiClient: BaseApiClient;
  apiContext: APIRequestContext;
}

export const test = base.extend<FrameworkFixtures>({
  apiContext: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      baseURL: frameworkEnvironment.apiBaseUrl,
      ...(frameworkEnvironment.apiToken
        ? { extraHTTPHeaders: { Authorization: `Bearer ${frameworkEnvironment.apiToken}` } }
        : {}),
    });
    await use(context);
    await context.dispose();
  },
  apiClient: async ({ apiContext }, use) => {
    await use(new BaseApiClient(apiContext, frameworkEnvironment.apiBaseUrl));
  },
});

export { expect } from "@playwright/test";
