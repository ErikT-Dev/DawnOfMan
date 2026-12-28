import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { GameIntent } from "../shared/GameIntent";
import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { faceUpHexAt } from "./faceUpHexAt";
import { forageBonusesOf } from "./forageBonusesOf";
import { isHungry } from "./isHungry";
import { isReadyToAct } from "./isReadyToAct";
import { missingFoodFor } from "./missingFoodFor";
import { spareResources } from "./spareResources";
import { withPlentyChoice } from "./withPlentyChoice";

type RoomForGains =
  { readonly isPossible: false } | { readonly isPossible: true; readonly makeRoom?: Resource };

function canForage(hex: FaceUpHexView): boolean {
  return (
    hex.forage !== "None" &&
    hex.exhaustedBy === null &&
    !hex.isRecovered &&
    hex.eventSpot !== "Inhospitable"
  );
}

function heldAfterPaying(tribe: TribeView, hex: FaceUpHexView, resource: Resource): number {
  return tribe.resources[resource] + Math.min(0, hex.effect[resource] ?? 0);
}

function isBetterToGiveUp(tribe: TribeView, resource: Resource, than: Resource): boolean {
  const spare = spareResources(tribe);
  if (spare[resource] !== spare[than]) {
    return spare[resource] > spare[than];
  }
  return tribe.resources[resource] > tribe.resources[than];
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
    (resource) => !gained.includes(resource) && heldAfterPaying(tribe, hex, resource) >= excess,
  ).reduce<Resource | undefined>(
    (best, resource) =>
      best === undefined || isBetterToGiveUp(tribe, resource, best) ? resource : best,
    undefined,
  );
  if (makeRoom !== undefined) {
    return { isPossible: true, makeRoom };
  }
  return { isPossible: excess < gains };
}

function keepsFoodForFeeding(tribe: TribeView, hex: FaceUpHexView): boolean {
  const foodCost = Math.min(0, hex.effect.Food ?? 0);
  const healthCost = Math.min(0, hex.effect.Health ?? 0);
  const missingFood = missingFoodFor(tribe, foodCost);
  const paid = {
    ...tribe,
    food: tribe.food + foodCost + missingFood,
    health: tribe.health + healthCost - missingFood,
  };
  return foodCost === 0 || !isHungry(paid);
}

function withBonuses(tribe: TribeView, hex: FaceUpHexView): FaceUpHexView {
  const effect = forageBonusesOf(tribe, hex).reduce<HexEffect>(
    (total, bonus) =>
      Object.fromEntries(
        HEX_EFFECT_NAMES.map((name) => [name, (total[name] ?? 0) + (bonus[name] ?? 0)]),
      ),
    hex.effect,
  );
  return { ...hex, effect };
}

function forageAt(tribe: TribeView, hex: FaceUpHexView): ReadonlyArray<GameIntent> {
  if (
    !canForage(hex) ||
    !canPayKeepingHealth(tribe, [hex.effect]) ||
    !keepsFoodForFeeding(tribe, hex)
  ) {
    return [];
  }
  const room = roomForGains(tribe, withBonuses(tribe, hex));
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
