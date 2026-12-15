import type { CountCondition } from "./CountCondition";

const UNITS_CONDITION = /^(?:(\d+) )?\[(Human|Warrior|Leader)\]$/u;

export function countConditionOf(text: string): CountCondition | undefined {
  if (text === "") {
    return { kind: "always" };
  }
  if (text === "village" || text === "city") {
    return { kind: "settlement", level: text };
  }
  const [, count, unit] = UNITS_CONDITION.exec(text) ?? [];
  if (unit !== "Human" && unit !== "Warrior" && unit !== "Leader") {
    return undefined;
  }
  return { kind: "units", unit, count: count === undefined ? 1 : Number(count) };
}
