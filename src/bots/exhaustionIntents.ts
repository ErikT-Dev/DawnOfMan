import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { neighboursOfKind } from "./neighboursOfKind";

const RECOVER_CULTURE = 2;

function connectedHexes(view: PlayerView, tribe: TribeView): ReadonlyArray<HexKey> {
  const places = tribe.units.flatMap((unit) => [
    unit.at,
    ...neighboursOfKind(unit.at, view, "face_up"),
  ]);
  return places.filter((at, index) => places.indexOf(at) === index);
}

function canExhaust(view: PlayerView, tribe: TribeView): boolean {
  const countersOnMap = view.hexes.filter(
    (hex) => hex.kind === "face_up" && hex.exhaustedBy === tribe.seat,
  ).length;
  return (
    tribe.unlocked.includes("hex exhaustion") &&
    tribe.exhaustionCounters > 0 &&
    tribe.action >= 1 &&
    tribe.resources.Opportunity > countersOnMap + 1
  );
}

function canRecover(tribe: TribeView): boolean {
  return (
    tribe.unlocked.includes("hex recovery") &&
    tribe.influence >= 1 &&
    tribe.resources.Culture >= RECOVER_CULTURE
  );
}

export function exhaustionIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  const isExhausting = canExhaust(view, tribe);
  const isRecovering = canRecover(tribe);
  return connectedHexes(view, tribe).flatMap((at): ReadonlyArray<GameIntent> => {
    const hex = faceUpHexAt(view, at);
    if (hex === undefined) {
      return [];
    }
    if (hex.exhaustedBy === null) {
      return isExhausting ? [{ type: "exhaust", at }] : [];
    }
    return isRecovering ? [{ type: "recover", at }] : [];
  });
}
