import { test, expect } from "@playwright/test";
import { createTestRecord } from "../../data/factories/test-record.js";

test("test record factory creates isolated records", () => {
  const record = createTestRecord("TC-002");

  expect(record.id).toMatch(
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  );
  expect(record.name).toBe("TC-002 test record");
  expect(record.active).toBe(true);
});
