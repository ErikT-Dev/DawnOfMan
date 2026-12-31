import type { SettlementLevel } from "../shared/SettlementLevel";
import type { UnitKind } from "../shared/UnitKind";
import { UPKEEP_PER_PART } from "../shared/UPKEEP_PER_PART";
import type { UpkeepPart } from "../shared/UpkeepPart";
import type { UpkeepPartName } from "../shared/UpkeepPartName";
import type { Tribe } from "./Tribe";
import { techBonusOf } from "./techBonusOf";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";

const UNITS_WITHOUT_UPKEEP = 2;
const STRENGTH_PER_UPKEEP = 4;

function partOf(part: UpkeepPartName, has: number, times = has): UpkeepPart {
  return { part, has, adds: 0 + times * UPKEEP_PER_PART[part] };
}

function unitCountOf(tribe: Pick<Tribe, "units">, kind: UnitKind): number {
  return tribe.units.filter((unit) => unit.kind === kind).length;
}

function settlementCountOf(tribe: Pick<Tribe, "settlements">, level: SettlementLevel): number {
  return tribe.settlements.filter((settlement) => settlement.level === level).length;
}

function unitPartsOf(tribe: Pick<Tribe, "units">): ReadonlyArray<UpkeepPart> {
  const beyondFirst = Math.max(0, tribe.units.length - UNITS_WITHOUT_UPKEEP);
  return [
    partOf("units beyond the first 2", beyondFirst),
    partOf("Warrior", unitCountOf(tribe, "Warrior")),
    partOf("Leader", unitCountOf(tribe, "Leader")),
  ];
}

function settlementPartsOf(tribe: Pick<Tribe, "settlements">): ReadonlyArray<UpkeepPart> {
  const first = Math.min(1, tribe.settlements.length);
  const further = tribe.settlements.length - first;
  return [
    partOf("first settlement", first),
    partOf("further settlements", further),
    partOf("village", settlementCountOf(tribe, "village")),
    partOf("city", settlementCountOf(tribe, "city")),
  ];
}

function traditionPartsOf(tribe: Pick<Tribe, "traditions">): ReadonlyArray<UpkeepPart> {
  const adoptions = Object.values(tribe.traditions).reduce((sum, times) => sum + times, 0);
  const tradeRanges = tribe.traditions["Trade range"];
  return [
    partOf("traditions", adoptions),
    partOf("the tradition Trade range", tradeRanges),
  ];
}

export function upkeepPartsOf(
  tribe: Pick<
    Tribe,
    | "units"
    | "strength"
    | "boxTenUses"
    | "age"
    | "cards"
    | "complete"
    | "settlements"
    | "domesticated"
    | "traditions"
    | "spiritGuidance"
  >,
  effects: ReadonlyArray<TechEffect> = techEffectsOf(tribe),
): ReadonlyArray<UpkeepPart> {
  const guidances = tribe.spiritGuidance.length;
  return [
    ...unitPartsOf(tribe),
    ...settlementPartsOf(tribe),
    partOf("Strength", tribe.strength, Math.floor(tribe.strength / STRENGTH_PER_UPKEEP)),
    ...traditionPartsOf(tribe),
    partOf("ages", tribe.age),
    partOf("domestications", tribe.domesticated.length),
    partOf("spirit guidances", guidances),
    partOf("the experience box 10", tribe.boxTenUses),
    partOf("discoveries", techBonusOf(tribe, "lower_upkeep_level", effects)),
  ];
}
