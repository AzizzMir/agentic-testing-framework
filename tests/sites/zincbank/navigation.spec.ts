import { test, expect } from "@playwright/test";

test.describe("ZincBank public navigation @zincbank", () => {
  test("home page describes the advertised banking features", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByText("Checking & Savings")).toBeVisible();
    await expect(page.getByText("Move money", { exact: true })).toBeVisible();
    await expect(page.getByText("ZincBank Card", { exact: true })).toBeVisible();
    await expect(page.getByText("Statements & history", { exact: true })).toBeVisible();
  });

  test("home page links to account application and sign in", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("link", { name: "Open account", exact: true }).first(),
    ).toHaveAttribute("href", "/apply");
    await expect(page.getByRole("link", { name: "Log in", exact: true }).first()).toHaveAttribute(
      "href",
      "/login",
    );
  });

  test("account application advances from account selection to personal details", async ({
    page,
  }) => {
    await page.goto("/apply");

    await expect(page.getByText("Step 1 of 6 · Choose your accounts")).toBeVisible();
    await expect(
      page.getByRole("checkbox", { name: "Checking account (always included)" }),
    ).toBeChecked();
    const savings = page.getByRole("checkbox", { name: "Open a savings account" });
    await expect(savings).not.toBeChecked();
    await savings.check();
    await expect(savings).toBeChecked();
    await savings.uncheck();
    await expect(savings).not.toBeChecked();
    await expect(
      page.getByRole("checkbox", { name: "Joint account (coming soon)" }),
    ).toBeDisabled();

    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("Step 2 of 6 · About you")).toBeVisible();
    await expect(page.getByRole("textbox", { name: "First name" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Last name" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Phone" })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Date of birth" })).toBeVisible();
    await expect(page.getByText("Optional", { exact: true })).toHaveCount(2);
  });

  test("personal details step reports missing required fields", async ({ page }) => {
    await page.goto("/apply");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(
      page.getByRole("alert").filter({ hasText: "First name is required" }),
    ).toBeVisible();
    await expect(
      page.getByRole("alert").filter({ hasText: "Last name is required" }),
    ).toBeVisible();
    await expect(
      page.getByRole("alert").filter({ hasText: "Enter a valid email address" }),
    ).toBeVisible();
  });

  test("personal details step rejects an invalid email address", async ({ page }) => {
    await page.goto("/apply");
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("textbox", { name: "First name" }).fill("QA");
    await page.getByRole("textbox", { name: "Last name" }).fill("Tester");
    await page.getByRole("textbox", { name: "Email" }).fill("not-an-email");
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(
      page.getByRole("alert").filter({ hasText: "Enter a valid email address" }),
    ).toBeVisible();
    await expect(page.getByText("Step 2 of 6 · About you")).toBeVisible();
  });

  test("back navigation preserves the selected optional account", async ({ page }) => {
    await page.goto("/apply");
    await page.getByRole("checkbox", { name: "Open a savings account" }).check();
    await page.getByRole("button", { name: "Continue" }).click();
    await page.getByRole("textbox", { name: "First name" }).fill("QA");
    await page.getByRole("textbox", { name: "Last name" }).fill("Tester");
    await page.getByRole("textbox", { name: "Email" }).fill("qa.tester@example.test");
    await page.getByRole("button", { name: "Back" }).click();

    await expect(page.getByText("Step 1 of 6 · Choose your accounts")).toBeVisible();
    await expect(page.getByRole("checkbox", { name: "Open a savings account" })).toBeChecked();
  });

  test("sign-in form gives feedback when submitted empty", async ({ page }) => {
    await page.goto("/login");
    await page.getByRole("button", { name: "Sign in" }).click();

    await expect(page.getByRole("note")).toContainText("Enter your email and password.");
  });
});
