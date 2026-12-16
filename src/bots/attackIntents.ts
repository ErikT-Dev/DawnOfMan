import { ATTACK_COST } from "../shared/ATTACK_COST";
import type { AttackIntent } from "../shared/AttackIntent";
import { CONQUEST_CHOICES } from "../shared/CONQUEST_CHOICES";
import { CONQUEST_COST } from "../shared/CONQUEST_COST";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import type { UnitKind } from "../shared/UnitKind";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { faceUpHexAt } from "./faceUpHexAt";
import { isReadyToAct } from "./isReadyToAct";
import { neighboursOfKind } from "./neighboursOfKind";
import { stepsBetween } from "./stepsBetween";
import { withPlentyChoice } from "./withPlentyChoice";

type Fighter = {
  readonly tribe: TribeView;
  readonly kind: UnitKind;
  readonly at: HexKey;
};

function expectedStrength({ tribe, kind, at }: Fighter): number {
  const base = kind === "Human" ? Math.floor(tribe.strengthInEffect / 2) : tribe.strengthInEffect;
  const isNearLeader = tribe.units.some(
    (unit) => unit.kind === "Leader" && stepsBetween(unit.at, at) <= 1,
  );
  return base + (isNearLeader ? 1 : 0);
}

function defenderAt(view: PlayerView, tribe: TribeView, at: HexKey): Fighter | undefined {
  const defending = view.tribes.find(
    (other) => other.seat !== tribe.seat && other.units.some((unit) => unit.at === at),
  );
  const unit = defending?.units.find((candidate) => candidate.at === at);
  return defending === undefined || unit === undefined
    ? undefined
    : { tribe: defending, kind: unit.kind, at };
}

function hasOtherSettlementAt(view: PlayerView, tribe: TribeView, at: HexKey): boolean {
  return view.tribes.some(
    (other) =>
      other.seat !== tribe.seat && other.settlements.some((settlement) => settlement.at === at),
  );
}

function isBeatable(view: PlayerView, tribe: TribeView, to: HexKey, strength: number): boolean {
  const defender = defenderAt(view, tribe, to);
  if (defender !== undefined) {
    return expectedStrength(defender) < strength;
  }
  return hasOtherSettlementAt(view, tribe, to);
}

function attackOn(view: PlayerView, tribe: TribeView, from: HexKey, to: HexKey): GameIntent {
  const attack: AttackIntent = hasOtherSettlementAt(view, tribe, to)
    ? {
        type: "attack",
        from,
        to,
        settlement: CONQUEST_CHOICES[view.round % CONQUEST_CHOICES.length] ?? "take",
      }
    : { type: "attack", from, to };
  return withPlentyChoice(faceUpHexAt(view, to), attack);
}

function canAttackOn(view: PlayerView, tribe: TribeView, to: HexKey): boolean {
  return (
    !hasOtherSettlementAt(view, tribe, to) ||
    canPayKeepingHealth(tribe, [ATTACK_COST, CONQUEST_COST])
  );
}

export function attackIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (!canPayKeepingHealth(tribe, [ATTACK_COST])) {
    return [];
  }
  return tribe.units
    .filter((unit) => unit.kind !== "Human" && isReadyToAct(unit) && unit.movesUsed === 0)
    .flatMap((unit) => {
      const strength = expectedStrength({ tribe, kind: unit.kind, at: unit.at });
      return neighboursOfKind(unit.at, view, "face_up")
        .filter((to) => isBeatable(view, tribe, to, strength) && canAttackOn(view, tribe, to))
        .map((to) => attackOn(view, tribe, unit.at, to));
    });
}
