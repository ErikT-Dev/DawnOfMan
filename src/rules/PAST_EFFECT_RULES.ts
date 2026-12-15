import type { EffectRule } from "./EffectRule";
import { GAINS_PATTERN } from "./GAINS_PATTERN";
import { gainEffect } from "./gainEffect";
import type { PastTrigger } from "./PastTrigger";
import { readHexMatch } from "./readHexMatch";
import type { TechEffect } from "./TechEffect";

function pastEffect(trigger: PastTrigger, gains: string | undefined): ReadonlyArray<TechEffect> | undefined {
  return gainEffect(gains ?? "", (gain) => ({ kind: "past_tense", trigger, gain }));
}

function humanMovedEffect(
  direction: string | undefined,
  target: string | undefined,
  gains: string | undefined,
): ReadonlyArray<TechEffect> | undefined {
  const hexes = readHexMatch(target ?? "");
  if (
    hexes === undefined ||
    (direction !== "to" && direction !== "from" && direction !== "from or to" && direction !== "into")
  ) {
    return undefined;
  }
  return pastEffect({ kind: "human_moved", direction, hexes }, gains);
}

export const PAST_EFFECT_RULES: ReadonlyArray<EffectRule> = [
  {
    pattern: String.raw`When \[Human\] moved (from or to|from|to|into) (\w+) ${GAINS_PATTERN}`,
    read: ([direction, target, gains]) => humanMovedEffect(direction, target, gains),
  },
  {
    pattern: String.raw`When \[Warrior\] moved to your home terrain ${GAINS_PATTERN}`,
    read: ([gains]) => pastEffect({ kind: "warrior_moved_to_home_terrain" }, gains),
  },
  {
    pattern: String.raw`When (\d+) \[Human\] moved ${GAINS_PATTERN}`,
    read: ([count, gains]) => pastEffect({ kind: "humans_moved", count: Number(count) }, gains),
  },
  {
    pattern: String.raw`When (\d+) of your \[Human\] were connected ${GAINS_PATTERN}`,
    read: ([count, gains]) => pastEffect({ kind: "humans_connected", count: Number(count) }, gains),
  },
  {
    pattern: String.raw`When \[Leader\] was connected to your unit ${GAINS_PATTERN}`,
    read: ([gains]) => pastEffect({ kind: "leader_connected_to_unit" }, gains),
  },
  {
    pattern: String.raw`When \[Leader\] was connected to settlement ${GAINS_PATTERN}`,
    read: ([gains]) => pastEffect({ kind: "leader_connected_to_settlement" }, gains),
  },
  {
    pattern: String.raw`When hunted ${GAINS_PATTERN}`,
    read: ([gains]) => pastEffect({ kind: "hunted" }, gains),
  },
  {
    pattern: String.raw`When attacked the attacker receives -(\d+) Health`,
    read: ([amount]) => [{ kind: "attacker_loses_health", amount: Number(amount) }],
  },
  {
    pattern: String.raw`When starved ${GAINS_PATTERN}`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "event_gain", event: "starved", gain })),
  },
  {
    pattern: String.raw`When attacked ${GAINS_PATTERN}`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "event_gain", event: "attacked", gain })),
  },
  {
    pattern: String.raw`When you receive a discovery card ${GAINS_PATTERN}`,
    read: ([gains]) =>
      gainEffect(gains ?? "", (gain) => ({ kind: "event_gain", event: "receive_card", gain })),
  },
  {
    pattern: String.raw`Every mastering ${GAINS_PATTERN}`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "event_gain", event: "mastering", gain })),
  },
  {
    pattern: String.raw`Every build ${GAINS_PATTERN}`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "event_gain", event: "build", gain })),
  },
  {
    pattern: String.raw`Every train: ${GAINS_PATTERN}`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "event_gain", event: "train", gain })),
  },
];
