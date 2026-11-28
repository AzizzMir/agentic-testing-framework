export type EnvironmentName = "local" | "development" | "test" | "staging";
export type TargetMode = "demo" | "external";

export interface FrameworkEnvironment {
  name: EnvironmentName;
  targetMode: TargetMode;
  baseUrl: string;
  apiBaseUrl: string;
  username: string | undefined;
  password: string | undefined;
  apiToken: string | undefined;
  workers: number;
}

export interface EnvironmentOverrides {
  ENVIRONMENT?: string;
  TARGET_MODE?: string;
  BASE_URL?: string;
  API_BASE_URL?: string;
  TEST_USERNAME?: string;
  TEST_PASSWORD?: string;
  TEST_API_TOKEN?: string;
  PLAYWRIGHT_WORKERS?: string;
}

const environmentDefaults: Record<EnvironmentName, { baseUrl: string; apiBaseUrl: string }> = {
  local: {
    baseUrl: "http://127.0.0.1:4173",
    apiBaseUrl: "http://127.0.0.1:4173/api",
  },
  development: {
    baseUrl: "https://development.example.invalid",
    apiBaseUrl: "https://development.example.invalid/api",
  },
  test: {
    baseUrl: "https://test.example.invalid",
    apiBaseUrl: "https://test.example.invalid/api",
  },
  staging: {
    baseUrl: "https://staging.example.invalid",
    apiBaseUrl: "https://staging.example.invalid/api",
  },
};

export function parseEnvironmentName(value: string | undefined): EnvironmentName {
  if (value === "development" || value === "test" || value === "staging") {
    return value;
  }
  return "local";
}

export function parseTargetMode(value: string | undefined): TargetMode {
  if (value === undefined || value === "demo") return "demo";
  if (value === "external") return "external";
  throw new Error(`Unsupported TARGET_MODE "${value}". Expected "demo" or "external".`);
}

function validateBaseUrl(value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("BASE_URL must be an absolute HTTP or HTTPS URL.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("BASE_URL must use HTTP or HTTPS.");
  }
  if (url.username || url.password) {
    throw new Error("BASE_URL must not contain credentials. Use the supported secret variables.");
  }
  return value;
}

export function parsePositiveInteger(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export function loadEnvironment(
  overrides: EnvironmentOverrides = process.env,
): FrameworkEnvironment {
  const name = parseEnvironmentName(overrides.ENVIRONMENT);
  const targetMode = parseTargetMode(overrides.TARGET_MODE);
  const defaults = environmentDefaults[name];
  if (targetMode === "external" && !overrides.BASE_URL) {
    throw new Error("BASE_URL must be set when TARGET_MODE=external.");
  }
  const baseUrl = validateBaseUrl(overrides.BASE_URL ?? defaults.baseUrl);

  return {
    name,
    targetMode,
    baseUrl,
    apiBaseUrl:
      overrides.API_BASE_URL ?? (targetMode === "external" ? baseUrl : defaults.apiBaseUrl),
    username: overrides.TEST_USERNAME,
    password: overrides.TEST_PASSWORD,
    apiToken: overrides.TEST_API_TOKEN,
    workers: parsePositiveInteger(overrides.PLAYWRIGHT_WORKERS, 2),
  };
}
