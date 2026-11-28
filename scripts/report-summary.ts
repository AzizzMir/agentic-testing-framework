import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

interface AllureResult {
  status?: "passed" | "failed" | "broken" | "skipped" | "unknown";
  start?: number;
  stop?: number;
}

async function main(): Promise<void> {
  const resultsDirectory = "allure-results";
  const counts = { passed: 0, failed: 0, broken: 0, skipped: 0, unknown: 0 };
  let duration = 0;

  try {
    const entries = await readdir(resultsDirectory);
    for (const entry of entries.filter((name) => name.endsWith("-result.json"))) {
      const result = JSON.parse(
        await readFile(join(resultsDirectory, entry), "utf8"),
      ) as AllureResult;
      const status = result.status ?? "unknown";
      counts[status] += 1;
      if (typeof result.start === "number" && typeof result.stop === "number") {
        duration += Math.max(0, result.stop - result.start);
      }
    }

    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
    console.log(
      `Allure: total=${total}, passed=${counts.passed}, failed=${counts.failed}, broken=${counts.broken}, skipped=${counts.skipped}, unknown=${counts.unknown}, duration=${duration}ms`,
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      console.log("Allure: no results directory found");
    } else {
      throw error;
    }
  }
}

await main();
