import type { EffectRule } from "./EffectRule";
import { GAINS_PATTERN } from "./GAINS_PATTERN";
import { gainEffect } from "./gainEffect";
import { readHexMatch } from "./readHexMatch";
import { TECH_ACTIONS } from "./TECH_ACTIONS";
import type { TechEffect } from "./TechEffect";

function connectedMatch(text: string | undefined): ReturnType<typeof readHexMatch> | null {
  return text === undefined || text === "" ? null : readHexMatch(text);
}

function actionBonus(
  name: string | undefined,
  connected: string | undefined,
  gains: string | undefined,
): ReadonlyArray<TechEffect> | undefined {
  const action = TECH_ACTIONS.find((candidate) => candidate.toLowerCase() === name?.toLowerCase());
  const connectedTo = connectedMatch(connected);
  return action === undefined || connectedTo === undefined
    ? undefined
    : gainEffect(gains ?? "", (gain) => ({ kind: "action_bonus", action, connectedTo, gain }));
}

function forageBonus(
  subject: string | undefined,
  connected: string | undefined,
  gains: string | undefined,
): ReadonlyArray<TechEffect> | undefined {
  const hexes = readHexMatch(subject ?? "");
  const connectedTo = connectedMatch(connected);
  return hexes === undefined || connectedTo === undefined
    ? undefined
    : gainEffect(gains ?? "", (gain) => ({ kind: "forage_bonus", hexes, connectedTo, gain }));
}

export const BONUS_EFFECT_RULES: ReadonlyArray<EffectRule> = [
  {
    pattern: String.raw`Scouting \+(\d+) hex and ${GAINS_PATTERN}`,
    read: ([amount, gains]) => {
      const bonus = actionBonus("Scouting", undefined, gains);
      return bonus === undefined ? undefined : [{ kind: "scouting_hexes", amount: Number(amount) }, ...bonus];
    },
  },
  {
    pattern: String.raw`Hunting connected to your unit ${GAINS_PATTERN}`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "hunting_next_to_unit", gain })),
  },
  {
    pattern: String.raw`(Hunting|Scouting|Trade|Attack)(?: connected to (.+?))? ${GAINS_PATTERN}`,
    read: ([action, connected, gains]) => actionBonus(action, connected, gains),
  },
  {
    pattern: String.raw`(\w+) (\+\d+)`,
    read: ([name, amount]) => forageBonus(name, undefined, `${amount ?? ""} ${name ?? ""}`),
  },
  {
    pattern: String.raw`(.+?)(?: connected to (.+?))? ${GAINS_PATTERN}`,
    read: ([subject, connected, gains]) => forageBonus(subject, connected, gains),
  },
];
