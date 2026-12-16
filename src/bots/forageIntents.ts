import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { faceUpHexAt } from "./faceUpHexAt";
import { isReadyToAct } from "./isReadyToAct";
import { isShortOfFood } from "./isShortOfFood";
import { withPlentyChoice } from "./withPlentyChoice";

const EXTRA_GAINS_ALLOWED = 1;

type RoomForGains =
  { readonly isPossible: false } | { readonly isPossible: true; readonly makeRoom?: Resource };

function canForage(hex: FaceUpHexView): boolean {
  return (
    hex.forage !== "None" &&
    hex.exhaustedBy === null &&
    !hex.isRecovered &&
    !hex.eventSpots.includes("Inhospitable")
  );
}

function heldAfterPaying(tribe: TribeView, hex: FaceUpHexView, resource: Resource): number {
  return tribe.resources[resource] + Math.min(0, hex.effect[resource] ?? 0);
}

function roomForGains(tribe: TribeView, hex: FaceUpHexView): RoomForGains {
  const gained = RESOURCES.filter((resource) => (hex.effect[resource] ?? 0) > 0);
  const gains = gained.reduce((total, resource) => total + (hex.effect[resource] ?? 0), 0);
  const held = RESOURCES.reduce(
    (total, resource) => total + heldAfterPaying(tribe, hex, resource),
    0,
  );
  const excess = held + gains - tribe.resourceLimit;
  if (gained.length === 0 || excess <= 0) {
    return { isPossible: true };
  }
  const makeRoom = RESOURCES.filter(
    (resource) =>
      !gained.includes(resource) &&
      heldAfterPaying(tribe, hex, resource) >= excess + EXTRA_GAINS_ALLOWED,
  ).reduce<Resource | undefined>(
    (most, resource) =>
      most === undefined || tribe.resources[resource] > tribe.resources[most] ? resource : most,
    undefined,
  );
  if (makeRoom !== undefined) {
    return { isPossible: true, makeRoom };
  }
  return { isPossible: excess < gains };
}

function keepsFoodForFeeding(tribe: TribeView, hex: FaceUpHexView): boolean {
  const foodCost = Math.min(0, hex.effect.Food ?? 0);
  return foodCost === 0 || !isShortOfFood({ ...tribe, food: tribe.food + foodCost });
}

function forageAt(tribe: TribeView, hex: FaceUpHexView): ReadonlyArray<GameIntent> {
  if (
    !canForage(hex) ||
    !canPayKeepingHealth(tribe, [hex.effect]) ||
    !keepsFoodForFeeding(tribe, hex)
  ) {
    return [];
  }
  const room = roomForGains(tribe, hex);
  if (!room.isPossible) {
    return [];
  }
  return [
    withPlentyChoice(
      hex,
      room.makeRoom === undefined
        ? { type: "forage", at: hex.at }
        : { type: "forage", at: hex.at, makeRoom: room.makeRoom },
    ),
  ];
}

export function forageIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  return tribe.units
    .filter((unit) => unit.kind !== "Warrior" && isReadyToAct(unit))
    .flatMap((unit) => {
      const hex = faceUpHexAt(view, unit.at);
      return hex === undefined ? [] : forageAt(tribe, hex);
    });
}
