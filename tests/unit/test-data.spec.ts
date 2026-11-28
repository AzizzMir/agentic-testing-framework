import { test, expect } from "@playwright/test";
import { createTestRecord } from "../../data/factories/test-record.js";

test("createTestRecord creates isolated, predictable test data", () => {
  const first = createTestRecord("TC-001");
  const second = createTestRecord("TC-001");

  expect(first.id).not.toBe(second.id);
  expect(first.name).toBe("TC-001 test record");
  expect(first.active).toBe(true);
});
