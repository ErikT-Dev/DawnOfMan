import { LASTING_CHANGES } from "../shared/LASTING_CHANGES";
import type { LastingChange } from "../shared/LastingChange";
import type { LastingLearning } from "../shared/LastingLearning";
import type { LearningSource } from "../shared/LearningSource";
import type { Tradition } from "../shared/Tradition";
import { TRADITIONS } from "../shared/TRADITIONS";
import type { NamedTechEffect } from "./NamedTechEffect";
import type { TechEffect } from "./TechEffect";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";
import type { Tribe } from "./Tribe";
import { UPKEEP_PER_DOMESTICATION } from "./UPKEEP_PER_DOMESTICATION";

type ChangingTribe = Pick<
  Tribe,
  "traditions" | "spiritGuidance" | "domesticated" | "age" | "boxTenUses"
>;

type Change = Extract<LastingLearning, { kind: "change" }>;

function change(changed: LastingChange, amount: number, from: LearningSource): Change {
  return { kind: "change", change: changed, amount, from };
}

function techChangeOf(effect: TechEffect): Pick<Change, "change" | "amount"> | undefined {
  if (
    effect.kind === "food_limit" ||
    effect.kind === "resource_limit" ||
    effect.kind === "holding_places"
  ) {
    return { change: effect.kind, amount: effect.amount };
  }
  return effect.kind === "lower_upkeep_level"
    ? { change: "upkeep_level", amount: -effect.amount }
    : undefined;
}

function techChangesOf(named: ReadonlyArray<NamedTechEffect>): ReadonlyArray<Change> {
  return named.flatMap(({ tech, effect }) => {
    const changed = techChangeOf(effect);
    return changed === undefined
      ? []
      : [change(changed.change, changed.amount, { kind: "tech", tech })];
  });
}

const TRADITION_CHANGES: Readonly<
  Record<Tradition, { readonly change: LastingChange; readonly perAdoption: number } | null>
> = {
  "Choose home terrain": null,
  "Better storage": { change: "food_limit", perAdoption: TRADITION_EFFECTS.foodLimit },
  "More resources": { change: "resource_limit", perAdoption: TRADITION_EFFECTS.resourceLimit },
  "Healthier life": { change: "health_limit", perAdoption: TRADITION_EFFECTS.healthLimit },
  "Trade range": { change: "trade_range", perAdoption: TRADITION_EFFECTS.tradeRange },
  "Free exhaustion": null,
  "Free recovery": null,
};

function traditionEffectsOf(
  tradition: Tradition,
  times: number,
  from: LearningSource,
): ReadonlyArray<Change> {
  const changed = TRADITION_CHANGES[tradition];
  return changed === null ? [] : [change(changed.change, times * changed.perAdoption, from)];
}

function traditionUpkeepOf(tradition: Tradition, times: number): number {
  const extra = tradition === "Trade range" ? times * TRADITION_EFFECTS.tradeRangeUpkeep : 0;
  return times * TRADITION_EFFECTS.upkeepPerAdoption + extra;
}

function traditionChangesOf(tribe: ChangingTribe): ReadonlyArray<Change> {
  return TRADITIONS.flatMap((tradition) => {
    const times = tribe.traditions[tradition];
    const from = { kind: "tradition", tradition, times } as const;
    return times === 0
      ? []
      : [
          ...traditionEffectsOf(tradition, times, from),
          change("upkeep_level", traditionUpkeepOf(tradition, times), from),
        ];
  });
}

function upkeepChangesOf(tribe: ChangingTribe): ReadonlyArray<Change> {
  return [
    ...(tribe.age > 0 ? [change("upkeep_level", -tribe.age, { kind: "age", age: tribe.age })] : []),
    ...tribe.domesticated.map(({ kind: domestication }) =>
      change("upkeep_level", -UPKEEP_PER_DOMESTICATION, { kind: "domestication", domestication }),
    ),
    ...tribe.spiritGuidance.map((guidance) =>
      change("upkeep_level", -TRADITION_EFFECTS.upkeepPerSpiritGuidance, {
        kind: "spirit_guidance",
        guidance,
      }),
    ),
    ...(tribe.boxTenUses > 0
      ? [
          change("upkeep_level", -tribe.boxTenUses, {
            kind: "experience_box_ten",
            times: tribe.boxTenUses,
          }),
        ]
      : []),
  ];
}

export function changeLearningsOf(
  tribe: ChangingTribe,
  named: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<LastingLearning> {
  const changes = [
    ...techChangesOf(named),
    ...traditionChangesOf(tribe),
    ...upkeepChangesOf(tribe),
  ];
  return LASTING_CHANGES.flatMap((changed) => changes.filter((each) => each.change === changed));
}
