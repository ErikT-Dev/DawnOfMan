import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";
import type { UnitKind } from "../shared/UnitKind";

const TRAINED_INTO: Readonly<Record<UnitKind, "Warrior" | "Leader" | null>> = {
  Human: "Warrior",
  Warrior: "Leader",
  Leader: null,
};

const TRAINING_MORALE = 3;

function countOf(tribe: TribeView, kind: UnitKind): number {
  return tribe.units.filter((unit) => unit.kind === kind).length;
}

function canPay(tribe: TribeView): boolean {
  const { Morale, Birth, Production } = tribe.resources;
  return (
    tribe.action >= 1 &&
    tribe.influence >= 1 &&
    Morale >= TRAINING_MORALE &&
    Birth >= 1 &&
    Production >= 1
  );
}

function keepsTheOrder(tribe: TribeView, from: UnitKind, into: UnitKind): boolean {
  return countOf(tribe, into) + 1 <= countOf(tribe, from) - 1;
}

export function trainIntents(tribe: TribeView): ReadonlyArray<GameIntent> {
  if (!canPay(tribe)) {
    return [];
  }
  return tribe.units
    .filter((unit) => {
      const trained = TRAINED_INTO[unit.kind];
      return (
        !unit.isNew &&
        trained !== null &&
        tribe.unlocked.includes(trained) &&
        keepsTheOrder(tribe, unit.kind, trained)
      );
    })
    .map((unit): GameIntent => ({ type: "train", at: unit.at }));
}
