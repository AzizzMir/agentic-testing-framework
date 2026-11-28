import { randomUUID } from "node:crypto";

export interface TestRecord {
  id: string;
  name: string;
  active: boolean;
  createdAt: string;
}

export function createTestRecord(testId: string): TestRecord {
  return {
    id: randomUUID(),
    name: `${testId} test record`,
    active: true,
    createdAt: new Date().toISOString(),
  };
}
