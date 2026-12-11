import { isRecord } from "../harness-check/isRecord.ts";
import type { Scenario } from "./Scenario.ts";
import type { ScenarioDriver } from "./ScenarioDriver.ts";
import { stepKindOf } from "./stepKindOf.ts";

function keysWithin(value: unknown): ReadonlyArray<string> {
  const items: ReadonlyArray<unknown> = Array.isArray(value) ? value : [value];
  return items.flatMap((item) => (isRecord(item) ? Object.keys(item) : []));
}

function unhandledNestedFields(scenario: Scenario, driver: ScenarioDriver): ReadonlyArray<string> {
  const parts = { given: scenario.given, then: scenario.then };
  return [...(driver.nestedFields ?? new Map<string, ReadonlySet<string>>()).entries()].flatMap(
    ([path, handled]) => {
      const [part, field = ""] = path.split(".");
      const container = part === "given" || part === "then" ? parts[part] : {};
      return [...new Set(keysWithin(container[field]))]
        .filter((key) => !handled.has(key))
        .map((key) => `${part ?? ""} ${field}.${key}`);
    },
  );
}

export function missingFor(scenario: Scenario, driver: ScenarioDriver): ReadonlyArray<string> {
  return [
    ...Object.keys(scenario.given)
      .filter((field) => !driver.givenFields.has(field))
      .map((field) => `given ${field}`),
    ...scenario.when
      .map(stepKindOf)
      .filter((kind) => !driver.steps.has(kind))
      .map((kind) => `step ${kind}`),
    ...Object.keys(scenario.then)
      .filter((field) => !driver.thenFields.has(field))
      .map((field) => `then ${field}`),
    ...unhandledNestedFields(scenario, driver),
    ...(driver.unhandledGivenValues?.(scenario.given) ?? []),
  ];
}
