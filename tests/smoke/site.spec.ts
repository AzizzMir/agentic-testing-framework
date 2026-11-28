import { test, expect } from "@playwright/test";

test("authorized target website responds to a browser request @external @smoke", async ({
  page,
}) => {
  const response = await page.goto("/");

  if (!response) throw new Error("Expected the target website to return a document response.");
  expect(
    response.status(),
    "Expected the target website to return a successful HTTP response",
  ).toBeLessThan(400);
  await expect(page.locator("body")).toBeVisible();
});
