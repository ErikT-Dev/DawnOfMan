import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { UnitView } from "../shared/UnitView";

const AXIAL_DIRECTIONS = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
] as const;

const END_TURN_SHARE = 0.25;

function pickOne<T>(choices: ReadonlyArray<T>, random: () => number): T | undefined {
  return choices[Math.floor(random() * choices.length)];
}

function neighboursOnMap(at: HexKey, view: PlayerView): ReadonlyArray<HexKey> {
  const [q = 0, r = 0] = at.split(",").map(Number);
  return AXIAL_DIRECTIONS.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`).filter(
    (key) => view.hexes.some((hex) => hex.at === key && hex.kind === "face_up"),
  );
}

function unmovedUnits(view: PlayerView): ReadonlyArray<UnitView> {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  if (tribe === undefined || tribe.action < 1) {
    return [];
  }
  return tribe.units.filter((unit) => unit.movesUsed === 0);
}

export function chooseRandomIntent(view: PlayerView, random: () => number): GameIntent {
  const unit = pickOne(unmovedUnits(view), random);
  if (unit === undefined || random() < END_TURN_SHARE) {
    return { type: "end_turn" };
  }
  const to = pickOne(neighboursOnMap(unit.at, view), random);
  return to === undefined ? { type: "end_turn" } : { type: "move", from: unit.at, to };
}
