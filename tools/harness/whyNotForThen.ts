import { isDeepStrictEqual } from "node:util";
import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { AbilityCheck } from "../../src/shared/AbilityCheck.ts";
import type { ActionCheck } from "../../src/shared/ActionCheck.ts";
import type { ActionChecks } from "../../src/shared/ActionChecks.ts";
import type { OwnView } from "../../src/shared/OwnView.ts";
import type { UnitActionCheck } from "../../src/shared/UnitActionCheck.ts";

type Reason = {
  readonly reason: string;
  readonly needs?: Readonly<Record<string, number>>;
};

type Button = {
  readonly about: Readonly<Record<string, unknown>>;
  readonly check: ActionCheck;
};

const OUTCOME_FIELDS: ReadonlyArray<string> = ["reason", "needs"];

const UNIT_ACTIONS: ReadonlyArray<UnitActionCheck["action"]> = [
  "move",
  "scout",
  "forage",
  "hunt",
  "attack",
  "attack_settlement",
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

function abilityActionOf(kind: AbilityCheck["kind"]): string {
  switch (kind) {
    case "purchase":
      return "pay";
    case "later_choice":
      return "choose_later";
    case "ability":
    case "tap":
    case "draw":
    case "settlement_hex":
      return "use_ability";
  }
}

function tribeButtonsOf(checks: ActionChecks): ReadonlyArray<Button> {
  const single = {
    exhaust: checks.exhaust,
    recover: checks.recover,
    discover: checks.discover,
    master: checks.master,
    end_turn: checks.endTurn,
    undo: checks.undo,
    influence_to_craft: checks.influenceToCraft,
    clear_marks: checks.clearMarks,
  };
  return [
    ...Object.entries(single).map(([action, check]) => ({ about: { action }, check })),
    ...checks.takeCards.map(({ card, check }) => ({
      about: { action: "take_card", card },
      check,
    })),
    ...checks.stealCards.map(({ card, check }) => ({
      about: { action: "steal_card", card },
      check,
    })),
    ...checks.traditions.map(({ tradition, check }) => ({
      about: { action: "adopt_tradition", tradition },
      check,
    })),
    ...checks.spiritGuidances.map(({ number, check }) => ({
      about: { action: "receive_spirit_guidance", number },
      check,
    })),
    ...checks.experienceBoxes.map(({ box, check }) => ({
      about: { action: "spend_experience", box },
      check,
    })),
    ...checks.trades.flatMap((trade) =>
      trade.checksByResourcesTaken.map((check, taking) => ({
        about: { action: "trade", with: trade.with, ...(taking === 0 ? {} : { taking }) },
        check,
      })),
    ),
    ...checks.abilities.map(({ kind, tech, check }) => ({
      about: { action: abilityActionOf(kind), discovery: tech },
      check,
    })),
  ];
}

function tribeReason(
  checks: ActionChecks,
  wanted: Readonly<Record<string, unknown>>,
): Reason {
  const button = tribeButtonsOf(checks).find(({ about }) => isDeepStrictEqual(about, wanted));
  if (button === undefined) {
    throw new Error(`the view has no button for ${JSON.stringify(wanted)}`);
  }
  return reasonOf(button.check);
}

export function whyNotForThen(own: OwnView, expected: unknown): ReadonlyArray<unknown> {
  const entries: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return entries.map((entry) => {
    const wanted = isRecord(entry) ? entry : {};
    const about = Object.fromEntries(
      Object.entries(wanted).filter(([field]) => !OUTCOME_FIELDS.includes(field)),
    );
    const isUnitAction = UNIT_ACTIONS.some((action) => action === wanted["action"]);
    const reason = isUnitAction ? unitReason(own, wanted) : tribeReason(own.actionChecks, about);
    return { ...about, ...reason };
  });
}
