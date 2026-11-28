import { test, expect } from "../fixtures/base.fixtures.js";

test.describe("Demo account registration @P0 @smoke @demo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/register");
  });

  test("TC-REG-001 registers successfully with valid credentials @smoke", async ({ page }) => {
    const email = `valid-${Date.now()}@example.test`;

    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill("SecurePass123!");
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page.getByRole("alert")).toContainText("Account created");
  });

  test("TC-REG-002 rejects a duplicate email", async ({ page }) => {
    await page.getByLabel("Email").fill("duplicate@example.test");
    await page.getByLabel("Password").fill("SecurePass123!");
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByRole("alert")).toContainText("Account created");

    await page.getByLabel("Email").fill("duplicate@example.test");
    await page.getByLabel("Password").fill("SecurePass123!");
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page.getByRole("alert")).toContainText("Email is already registered");
  });

  test("TC-REG-003 rejects passwords shorter than 12 characters", async ({ page }) => {
    await page.getByLabel("Email").fill(`short-${Date.now()}@example.test`);
    await page.getByLabel("Password").fill("Short123!");
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page.locator("#password-error")).toContainText(
      "Password must contain at least 12 characters",
    );
  });

  test("TC-REG-006 rejects passwords with fewer than three character groups", async ({ page }) => {
    await page.getByLabel("Email").fill(`groups-${Date.now()}@example.test`);
    await page.getByLabel("Password").fill("abcdefghijkl");
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page.locator("#password-error")).toContainText(
      "Password must contain at least three character groups",
    );
  });

  test("TC-REG-004 shows accessible errors for required fields", async ({ page }) => {
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Password is required")).toBeVisible();
  });

  test("TC-REG-005 keeps passwords out of visible UI and browser URL", async ({ page }) => {
    const password = "PrivatePass123!";
    await page.getByLabel("Email").fill(`security-${Date.now()}@example.test`);
    await page.getByLabel("Password").fill(password);
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page.getByRole("alert")).toContainText("Account created");
    await expect(page.url()).not.toContain(password);
    await expect(page.getByText(password)).toHaveCount(0);
  });
});
