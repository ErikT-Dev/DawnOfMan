import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import type { UnitKind } from "../shared/UnitKind";
import { isReadyToAct } from "./isReadyToAct";
import { neighboursOfKind } from "./neighboursOfKind";
import { stepsBetween } from "./stepsBetween";

const ATTACK_ACTIONS = 2;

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

function canPay(tribe: TribeView): boolean {
  const { Opportunity, Skill, Morale } = tribe.resources;
  return tribe.action >= ATTACK_ACTIONS && Math.min(Opportunity, Skill, Morale) >= 1;
}

export function attackIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (!canPay(tribe)) {
    return [];
  }
  return tribe.units
    .filter((unit) => unit.kind !== "Human" && isReadyToAct(unit) && unit.movesUsed === 0)
    .flatMap((unit) => {
      const strength = expectedStrength({ tribe, kind: unit.kind, at: unit.at });
      return neighboursOfKind(unit.at, view, "face_up")
        .filter((to) => {
          const defender = defenderAt(view, tribe, to);
          return defender !== undefined && expectedStrength(defender) < strength;
        })
        .map((to): GameIntent => ({ type: "attack", from: unit.at, to }));
    });
}
