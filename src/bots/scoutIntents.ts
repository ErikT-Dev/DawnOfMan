import { cardTechsOf } from "../shared/cardTechsOf";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";
import { movableUnits } from "./movableUnits";
import { neighboursOfKind } from "./neighboursOfKind";

const SCOUTED_HEXES = 2;
const EXTRA_HEX_EFFECT = /^Scouting \+1 hex/u;

function scoutedHexCount(tribe: TribeView): number {
  const extra = [...tribe.cards, ...tribe.complete].reduce(
    (total, { card, discovered }) =>
      total +
      cardTechsOf(card).filter(
        ({ name, effect }) => discovered.includes(name) && EXTRA_HEX_EFFECT.test(effect),
      ).length,
    0,
  );
  return SCOUTED_HEXES + extra;
}

function revealFrom(view: PlayerView, first: HexKey, count: number): ReadonlyArray<HexKey> {
  let reveal: ReadonlyArray<HexKey> = [first];
  while (reveal.length < count) {
    const turned = reveal;
    const next = turned
      .flatMap((at) => neighboursOfKind(at, view, "face_down"))
      .find((at) => !turned.includes(at));
    if (next === undefined) {
      return reveal;
    }
    reveal = [...reveal, next];
  }
  return reveal;
}

function scoutsFrom(unit: UnitView, view: PlayerView, count: number): ReadonlyArray<GameIntent> {
  return neighboursOfKind(unit.at, view, "face_down").flatMap(
    (first): ReadonlyArray<GameIntent> => {
      const reveal = revealFrom(view, first, count);
      return [
        { type: "scout", unit: unit.at, reveal, moveTo: first },
        { type: "scout", unit: unit.at, reveal },
      ];
    },
  );
}

export function scoutIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.food < 1 || tribe.influence < 1) {
    return [];
  }
  const count = scoutedHexCount(tribe);
  return movableUnits(tribe).flatMap((unit) => scoutsFrom(unit, view, count));
}
