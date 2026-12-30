import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { ActionCheck } from "../../src/shared/ActionCheck.ts";
import type { OwnView } from "../../src/shared/OwnView.ts";
import type { UnitActionCheck } from "../../src/shared/UnitActionCheck.ts";

type Reason = {
  readonly reason: string;
  readonly needs?: Readonly<Record<string, number>>;
};

const OUTCOME_FIELDS: ReadonlyArray<string> = ["reason", "needs"];

const UNIT_ACTIONS: ReadonlyArray<UnitActionCheck["action"]> = [
  "move",
  "scout",
  "forage",
  "hunt",
  "attack",
  "create",
  "train",
  "build",
  "upgrade",
  "rebuild",
  "domesticate",
];

function reasonOf(check: ActionCheck): Reason {
  switch (check.kind) {
    case "possible":
      return { reason: "none" };
    case "refused":
      return { reason: check.reason };
    case "unpaid":
      return { reason: "cannot_pay", needs: check.needs };
  }
}

function unitReason(own: OwnView, wanted: Readonly<Record<string, unknown>>): Reason {
  const checks = own.actionChecks.units.find(({ unit }) => unit === wanted["unit"]);
  if (checks === undefined) {
    throw new Error(`the view has no unit ${String(wanted["unit"])} of the player`);
  }
  const offered = checks.actions.find(({ action }) => action === wanted["action"]);
  return offered === undefined ? { reason: "not_offered" } : reasonOf(offered.check);
}

function reasonFor(own: OwnView, wanted: Readonly<Record<string, unknown>>): Reason {
  const { action } = wanted;
  if (action === "exhaust" || action === "recover") {
    return reasonOf(own.actionChecks[action]);
  }
  if (UNIT_ACTIONS.some((unitAction) => unitAction === action)) {
    return unitReason(own, wanted);
  }
  throw new Error(`the game driver does not handle why_not of ${String(action)} yet`);
}

export function whyNotForThen(own: OwnView, expected: unknown): ReadonlyArray<unknown> {
  const entries: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return entries.map((entry) => {
    const wanted = isRecord(entry) ? entry : {};
    const about = Object.entries(wanted).filter(([field]) => !OUTCOME_FIELDS.includes(field));
    return { ...Object.fromEntries(about), ...reasonFor(own, wanted) };
  });
}
