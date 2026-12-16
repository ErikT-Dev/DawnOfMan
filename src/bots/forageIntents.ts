import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { faceUpHexAt } from "./faceUpHexAt";
import { isReadyToAct } from "./isReadyToAct";
import { withPlentyChoice } from "./withPlentyChoice";

type RoomForGains =
  { readonly isPossible: false } | { readonly isPossible: true; readonly makeRoom?: Resource };

function canForage(hex: FaceUpHexView): boolean {
  return hex.forage !== "None" && hex.exhaustedBy === null && !hex.isRecovered;
}

function roomForGains(tribe: TribeView, hex: FaceUpHexView): RoomForGains {
  const gained = RESOURCES.filter((resource) => (hex.effect[resource] ?? 0) > 0);
  const held = RESOURCES.reduce((total, resource) => total + tribe.resources[resource], 0);
  if (gained.length === 0 || held < tribe.resourceLimit) {
    return { isPossible: true };
  }
  const makeRoom = RESOURCES.filter(
    (resource) => tribe.resources[resource] > 0 && !gained.includes(resource),
  ).reduce<Resource | undefined>(
    (most, resource) =>
      most === undefined || tribe.resources[resource] > tribe.resources[most] ? resource : most,
    undefined,
  );
  return makeRoom === undefined ? { isPossible: false } : { isPossible: true, makeRoom };
}

function forageAt(tribe: TribeView, hex: FaceUpHexView): ReadonlyArray<GameIntent> {
  if (!canForage(hex) || !canPayKeepingHealth(tribe, [hex.effect])) {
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
