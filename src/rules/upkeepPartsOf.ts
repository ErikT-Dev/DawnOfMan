import type { SettlementLevel } from "../shared/SettlementLevel";
import type { UnitKind } from "../shared/UnitKind";
import type { UpkeepPart } from "../shared/UpkeepPart";
import type { UpkeepPartName } from "../shared/UpkeepPartName";
import type { Tribe } from "./Tribe";
import { UPKEEP_PER_DOMESTICATION } from "./UPKEEP_PER_DOMESTICATION";
import { techBonusOf } from "./techBonusOf";
import type { TechEffect } from "./TechEffect";
import { techEffectsOf } from "./techEffectsOf";
import { TRADITION_EFFECTS } from "./TRADITION_EFFECTS";

const UNITS_WITHOUT_UPKEEP = 2;
const UPKEEP_PER_UNIT = 2;
const UPKEEP_PER_WARRIOR = 1;
const UPKEEP_PER_LEADER = 3;
const STRENGTH_PER_UPKEEP = 4;
const UPKEEP_FOR_FIRST_SETTLEMENT = 3;
const UPKEEP_PER_FURTHER_SETTLEMENT = 1;
const UPKEEP_PER_VILLAGE = 3;
const UPKEEP_PER_CITY = 5;

function raisingPart(part: UpkeepPartName, has: number, upkeepForEach = 1): UpkeepPart {
  return { part, has, adds: has * upkeepForEach };
}

function loweringPart(part: UpkeepPartName, has: number, upkeepForEach = 1): UpkeepPart {
  return { part, has, adds: 0 - has * upkeepForEach };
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
    raisingPart("units beyond the first 2", beyondFirst, UPKEEP_PER_UNIT),
    raisingPart("Warrior", unitCountOf(tribe, "Warrior"), UPKEEP_PER_WARRIOR),
    raisingPart("Leader", unitCountOf(tribe, "Leader"), UPKEEP_PER_LEADER),
  ];
}

function settlementPartsOf(tribe: Pick<Tribe, "settlements">): ReadonlyArray<UpkeepPart> {
  const first = Math.min(1, tribe.settlements.length);
  const further = tribe.settlements.length - first;
  return [
    raisingPart("first settlement", first, UPKEEP_FOR_FIRST_SETTLEMENT),
    raisingPart("further settlements", further, UPKEEP_PER_FURTHER_SETTLEMENT),
    raisingPart("village", settlementCountOf(tribe, "village"), UPKEEP_PER_VILLAGE),
    raisingPart("city", settlementCountOf(tribe, "city"), UPKEEP_PER_CITY),
  ];
}

function traditionPartsOf(tribe: Pick<Tribe, "traditions">): ReadonlyArray<UpkeepPart> {
  const adoptions = Object.values(tribe.traditions).reduce((sum, times) => sum + times, 0);
  const tradeRanges = tribe.traditions["Trade range"];
  return [
    raisingPart("traditions", adoptions, TRADITION_EFFECTS.upkeepPerAdoption),
    raisingPart("the tradition Trade range", tradeRanges, TRADITION_EFFECTS.tradeRangeUpkeep),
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
    {
      part: "Strength",
      has: tribe.strength,
      adds: Math.floor(tribe.strength / STRENGTH_PER_UPKEEP),
    },
    ...traditionPartsOf(tribe),
    loweringPart("ages", tribe.age),
    loweringPart("domestications", tribe.domesticated.length, UPKEEP_PER_DOMESTICATION),
    loweringPart("spirit guidances", guidances, TRADITION_EFFECTS.upkeepPerSpiritGuidance),
    loweringPart("the experience box 10", tribe.boxTenUses),
    loweringPart("discoveries", techBonusOf(tribe, "lower_upkeep_level", effects)),
  ];
}
