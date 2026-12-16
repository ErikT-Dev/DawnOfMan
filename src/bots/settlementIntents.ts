import { BUILD_COST } from "../shared/BUILD_COST";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { REBUILD_COST } from "../shared/REBUILD_COST";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import type { SettlementLevel } from "../shared/SettlementLevel";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { faceUpHexAt } from "./faceUpHexAt";
import { isReadyToAct } from "./isReadyToAct";
import { stepsBetween } from "./stepsBetween";

type Builders = {
  readonly at: HexKey;
  readonly helper: HexKey;
};

function buildersOf(tribe: TribeView): ReadonlyArray<Builders> {
  const humans = tribe.units.filter((unit) => unit.kind === "Human" && isReadyToAct(unit));
  return humans.flatMap((builder) =>
    humans
      .filter((helper) => stepsBetween(builder.at, helper.at) === 1)
      .map((helper) => ({ at: builder.at, helper: helper.at })),
  );
}

function isFreePiece(tribe: TribeView, level: SettlementLevel): boolean {
  return tribe.settlements.every((settlement) => settlement.level !== level);
}

function isBuildableHex(view: PlayerView, at: HexKey): boolean {
  const hex = faceUpHexAt(view, at);
  const isBlocked = view.tribes.some((tribe) =>
    tribe.settlements.some(
      (settlement) =>
        settlement.at === at ||
        (settlement.level !== "settlement" && stepsBetween(settlement.at, at) === 1),
    ),
  );
  return hex?.forage === "Food" && hex.exhaustedBy === null && !isBlocked;
}

function newSettlementIntents(
  view: PlayerView,
  tribe: TribeView,
  builders: ReadonlyArray<Builders>,
): ReadonlyArray<GameIntent> {
  const places = builders.filter(({ at }) => isBuildableHex(view, at));
  const canBuild =
    tribe.unlocked.includes("settlement") &&
    isFreePiece(tribe, "settlement") &&
    canPayKeepingHealth(tribe, [BUILD_COST]);
  const builds = canBuild ? places.map((place): GameIntent => ({ type: "build", ...place })) : [];
  const rebuilt = canPayKeepingHealth(tribe, [REBUILD_COST])
    ? tribe.lostSettlements.filter((level) => isFreePiece(tribe, level))
    : [];
  return [
    ...builds,
    ...rebuilt.flatMap((level) =>
      places.map((place): GameIntent => ({ type: "rebuild", ...place, level })),
    ),
  ];
}

function nextLevelOf(level: SettlementLevel): SettlementLevel | undefined {
  return SETTLEMENT_LEVELS[SETTLEMENT_LEVELS.indexOf(level) + 1];
}

function upgradeIntents(
  tribe: TribeView,
  builders: ReadonlyArray<Builders>,
): ReadonlyArray<GameIntent> {
  if (!canPayKeepingHealth(tribe, [BUILD_COST])) {
    return [];
  }
  return builders
    .filter(({ at }) =>
      tribe.settlements.some((settlement) => {
        const next = nextLevelOf(settlement.level);
        return (
          settlement.at === at &&
          next !== undefined &&
          tribe.unlocked.includes(next) &&
          isFreePiece(tribe, next)
        );
      }),
    )
    .map((place): GameIntent => ({ type: "upgrade", ...place }));
}

export function settlementIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  const builders = buildersOf(tribe);
  return [...newSettlementIntents(view, tribe, builders), ...upgradeIntents(tribe, builders)];
}
