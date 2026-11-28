import { test, expect } from "@playwright/test";
import {
  parseEnvironmentName,
  parsePositiveInteger,
  parseTargetMode,
  loadEnvironment,
} from "../../config/environments.js";

test("environment name defaults to local for unknown values", () => {
  expect(parseEnvironmentName(undefined)).toBe("local");
  expect(parseEnvironmentName("production")).toBe("local");
});

test("environment name accepts supported values", () => {
  expect(parseEnvironmentName("development")).toBe("development");
  expect(parseEnvironmentName("test")).toBe("test");
  expect(parseEnvironmentName("staging")).toBe("staging");
});

test("target mode defaults to demo and supports external websites", () => {
  expect(parseTargetMode(undefined)).toBe("demo");
  expect(parseTargetMode("external")).toBe("external");
});

test("external target requires an explicit HTTP URL", () => {
  expect(() => loadEnvironment({ TARGET_MODE: "external" })).toThrow(
    "BASE_URL must be set when TARGET_MODE=external.",
  );
  expect(() => loadEnvironment({ TARGET_MODE: "external", BASE_URL: "ftp://example.com" })).toThrow(
    "BASE_URL must use HTTP or HTTPS.",
  );
});

test("external target accepts an HTTP or HTTPS base URL", () => {
  const environment = loadEnvironment({
    TARGET_MODE: "external",
    BASE_URL: "https://example.com",
  });

  expect(environment.targetMode).toBe("external");
  expect(environment.baseUrl).toBe("https://example.com");
  expect(environment.apiBaseUrl).toBe("https://example.com");
});

test("worker count rejects invalid values", () => {
  expect(parsePositiveInteger(undefined, 2)).toBe(2);
  expect(parsePositiveInteger("0", 2)).toBe(2);
  expect(parsePositiveInteger("abc", 2)).toBe(2);
  expect(parsePositiveInteger("4", 2)).toBe(4);
});

test("environment config does not expose secret values as defaults", () => {
  const environment = loadEnvironment({});

  expect(environment.name).toBe("local");
  expect(environment.username).toBeUndefined();
  expect(environment.password).toBeUndefined();
  expect(environment.apiToken).toBeUndefined();
});
