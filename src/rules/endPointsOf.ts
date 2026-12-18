import type { SettlementLevel } from "../shared/SettlementLevel";
import { hasBothDomestications } from "./hasBothDomestications";
import type { Tribe } from "./Tribe";

const SETTLEMENT_END_POINTS: Readonly<Record<SettlementLevel, number>> = {
  settlement: 1,
  village: 3,
  city: 4,
};
const UPGRADES_FOR_A_POINT = 4;
const INFLUENCE_COUNT_PER_POINT = 3;
const STRENGTH_PER_POINT = 4;

type ScoredTribe = Pick<
  Tribe,
  "units" | "settlements" | "domesticated" | "upgrades" | "influenceCount" | "strength"
>;

export function endPointsOf(tribe: ScoredTribe): number {
  const upgradeCount = tribe.upgrades.Influence + tribe.upgrades.Strength + tribe.upgrades.Action;
  const pointsForHaving = [
    tribe.units.some((unit) => unit.kind === "Leader"),
    hasBothDomestications(tribe),
    upgradeCount >= UPGRADES_FOR_A_POINT,
  ].filter(Boolean).length;
  const settlementPoints = tribe.settlements.reduce(
    (points, settlement) => points + SETTLEMENT_END_POINTS[settlement.level],
    0,
  );
  return (
    pointsForHaving +
    settlementPoints +
    Math.floor(tribe.influenceCount / INFLUENCE_COUNT_PER_POINT) +
    Math.floor(tribe.strength / STRENGTH_PER_POINT)
  );
}
