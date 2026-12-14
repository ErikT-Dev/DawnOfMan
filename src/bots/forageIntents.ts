import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { GameIntent } from "../shared/GameIntent";
import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { heldAmountOf } from "../shared/heldAmountOf";
import { isReadyToAct } from "./isReadyToAct";

type RoomForGains =
  { readonly isPossible: false } | { readonly isPossible: true; readonly makeRoom?: Resource };

const HEALTH_KEPT = 4;

function canForage(hex: FaceUpHexView): boolean {
  return hex.forage !== "None" && hex.exhaustedBy === null && !hex.isRecovered;
}

function canAfford(tribe: TribeView, hex: FaceUpHexView): boolean {
  return HEX_EFFECT_NAMES.every((name) => {
    const amount = hex.effect[name] ?? 0;
    const lowest = name === "Health" ? HEALTH_KEPT : 0;
    return amount >= 0 || heldAmountOf(tribe, name) + amount >= lowest;
  });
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
  if (!canForage(hex) || !canAfford(tribe, hex)) {
    return [];
  }
  const room = roomForGains(tribe, hex);
  if (!room.isPossible) {
    return [];
  }
  return [
    room.makeRoom === undefined
      ? { type: "forage", at: hex.at }
      : { type: "forage", at: hex.at, makeRoom: room.makeRoom },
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
