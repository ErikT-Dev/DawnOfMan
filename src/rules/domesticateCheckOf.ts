import type { ActionCheck } from "../shared/ActionCheck";
import { DOMESTICATIONS } from "../shared/DOMESTICATIONS";
import { checkOfAttempts } from "./checkOfAttempts";
import { domesticate } from "./domesticate";
import { domesticationBonusOf } from "./domesticationBonusOf";
import { domesticationCostOf } from "./domesticationCostOf";
import { findOwnUnit } from "./findOwnUnit";
import { firstRefusalOf } from "./firstRefusalOf";
import { hexDistance } from "./hexDistance";
import { isUnlocked } from "./isUnlocked";
import type { UnitInMatch } from "./UnitInMatch";

export function domesticateCheckOf({ state, tribe, unit, discovered }: UnitInMatch): ActionCheck {
  const domesticator = findOwnUnit(state, tribe.seat, unit.at);
  const kindsLeft = DOMESTICATIONS.filter((kind) =>
    tribe.domesticated.every((domesticated) => domesticated.kind !== kind),
  );
  const refusal = firstRefusalOf([
    domesticator.ok ? undefined : domesticator.error,
    isUnlocked(tribe, "domestication") ? undefined : "not_unlocked",
    kindsLeft.length === 0 ? "limit_reached" : undefined,
  ]);
  if (refusal !== undefined) {
    return refusal;
  }
  const { range } = domesticationBonusOf(tribe);
  const price = domesticationCostOf(tribe);
  return checkOfAttempts(
    tribe,
    discovered
      .filter((at) => hexDistance(unit.at, at) <= range)
      .flatMap((at) =>
        kindsLeft.map((kind) => ({
          result: domesticate(state, {
            type: "domesticate",
            by: tribe.seat,
            receivedAt: 0,
            kind,
            unit: unit.at,
            at,
          }),
          price,
        })),
      ),
  );
}
