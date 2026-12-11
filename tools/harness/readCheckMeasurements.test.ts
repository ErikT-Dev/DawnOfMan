import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { readCheckMeasurements } from "./readCheckMeasurements.ts";

function savedFile(content: string): string {
  const file = join(mkdtempSync(join(tmpdir(), "check-measurements-")), "measurements.json");
  writeFileSync(file, content);
  return file;
}

it("reports no measurements before a check has saved any", () => {
  expect(readCheckMeasurements(join(tmpdir(), "no-such-folder", "measurements.json"))).toEqual(
    [],
  );
});

it("reports the measurements the last check saved", () => {
  const file = savedFile('{ "check-time": 2.5, "initial-download": 67.67 }');
  expect(readCheckMeasurements(file)).toEqual([
    { budget: "check-time", value: 2.5 },
    { budget: "initial-download", value: 67.67 },
  ]);
});

it("leaves out saved values that are not numbers", () => {
  expect(readCheckMeasurements(savedFile('{ "check-time": "slow" }'))).toEqual([]);
});
