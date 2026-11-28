import { test, expect } from "../fixtures/base.fixtures.js";

test.describe("Registration API @P0 @smoke @demo", () => {
  test("TC-REG-001 creates a valid registration", async ({ apiClient }) => {
    const response = await apiClient.post({
      path: "/api/register",
      data: {
        email: `api-valid-${Date.now()}@example.test`,
        password: "SecurePass123!",
      },
    });

    expect(response.status()).toBe(201);
    await expect(response).toBeOK();
    expect(await response.json()).toMatchObject({
      success: true,
      status: "pending_verification",
    });
  });

  test("TC-REG-002 rejects duplicate registrations", async ({ apiClient }) => {
    const email = `api-duplicate-${Date.now()}@example.test`;
    const payload = { email, password: "SecurePass123!" };

    const first = await apiClient.post({ path: "/api/register", data: payload });
    expect(first.status()).toBe(201);

    const second = await apiClient.post({ path: "/api/register", data: payload });
    expect(second.status()).toBe(409);
    expect(await second.json()).toMatchObject({
      success: false,
      error: "Email is already registered",
    });
  });

  test("TC-REG-003 validates password length", async ({ apiClient }) => {
    const response = await apiClient.post({
      path: "/api/register",
      data: {
        email: `api-short-${Date.now()}@example.test`,
        password: "Short123!",
      },
    });

    expect(response.status()).toBe(400);
    expect(await response.json()).toMatchObject({
      success: false,
      error: "Password must contain at least 12 characters",
    });
  });

  test("TC-REG-004 validates required fields", async ({ apiClient }) => {
    const response = await apiClient.post({
      path: "/api/register",
      data: {},
    });

    expect(response.status()).toBe(400);
    expect(await response.json()).toMatchObject({
      success: false,
      error: "Email and password are required",
    });
  });

  test("TC-REG-005 does not return password values", async ({ apiClient }) => {
    const password = "PrivatePass123!";
    const response = await apiClient.post({
      path: "/api/register",
      data: {
        email: `api-security-${Date.now()}@example.test`,
        password,
      },
    });

    expect(response.status()).toBe(201);
    const body = await response.text();
    expect(body).not.toContain(password);
  });

  test("TC-REG-006 rejects passwords with fewer than three character groups", async ({
    apiClient,
  }) => {
    const response = await apiClient.post({
      path: "/api/register",
      data: {
        email: `api-groups-${Date.now()}@example.test`,
        password: "abcdefghijkl",
      },
    });

    expect(response.status()).toBe(400);
    expect(await response.json()).toMatchObject({
      success: false,
      error: "Password must contain at least three character groups",
    });
  });
});
