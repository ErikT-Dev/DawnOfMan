import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { LoseUnitIntent } from "../shared/LoseUnitIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { ScoutIntent } from "../shared/ScoutIntent";
import type { TribeView } from "../shared/TribeView";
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
const SCOUT_SHARE = 0.5;
const MOVE_AFTER_SCOUT_SHARE = 0.5;

function pickOne<T>(choices: ReadonlyArray<T>, random: () => number): T | undefined {
  return choices[Math.floor(random() * choices.length)];
}

function neighboursOfKind(
  at: HexKey,
  view: PlayerView,
  kind: "face_up" | "face_down",
): ReadonlyArray<HexKey> {
  const [q = 0, r = 0] = at.split(",").map(Number);
  return AXIAL_DIRECTIONS.map(([stepQ, stepR]): HexKey => `${q + stepQ},${r + stepR}`).filter(
    (key) => view.hexes.some((hex) => hex.at === key && hex.kind === kind),
  );
}

function ownTribe(view: PlayerView): TribeView | undefined {
  return view.tribes.find((candidate) => candidate.seat === view.seat);
}

function unmovedUnits(tribe: TribeView | undefined): ReadonlyArray<UnitView> {
  if (tribe === undefined || tribe.action < 1) {
    return [];
  }
  return tribe.units.filter((unit) => unit.movesUsed === 0);
}

function scoutFrom(
  unit: UnitView,
  view: PlayerView,
  random: () => number,
): ScoutIntent | undefined {
  const first = pickOne(neighboursOfKind(unit.at, view, "face_down"), random);
  if (first === undefined) {
    return undefined;
  }
  const second = pickOne(neighboursOfKind(first, view, "face_down"), random);
  const reveal = second === undefined ? [first] : [first, second];
  return random() < MOVE_AFTER_SCOUT_SHARE
    ? { type: "scout", unit: unit.at, reveal, moveTo: first }
    : { type: "scout", unit: unit.at, reveal };
}

function canPayForScout(tribe: TribeView | undefined): boolean {
  return tribe !== undefined && tribe.food >= 1 && tribe.influence >= 1;
}

function unitToLose(
  view: PlayerView,
  tribe: TribeView | undefined,
  random: () => number,
): LoseUnitIntent | undefined {
  const isMyChoice =
    view.waitingChoice?.kind === "lose_unit" && view.waitingChoice.by === view.seat;
  const unit = isMyChoice ? pickOne(tribe?.units ?? [], random) : undefined;
  return unit === undefined ? undefined : { type: "lose_unit", at: unit.at };
}

export function chooseRandomIntent(view: PlayerView, random: () => number): GameIntent {
  const tribe = ownTribe(view);
  const loss = unitToLose(view, tribe, random);
  if (loss !== undefined) {
    return loss;
  }
  const unit = pickOne(unmovedUnits(tribe), random);
  if (unit === undefined || random() < END_TURN_SHARE) {
    return { type: "end_turn" };
  }
  const scout =
    random() < SCOUT_SHARE && canPayForScout(tribe) ? scoutFrom(unit, view, random) : undefined;
  if (scout !== undefined) {
    return scout;
  }
  const to = pickOne(neighboursOfKind(unit.at, view, "face_up"), random);
  return to === undefined ? { type: "end_turn" } : { type: "move", from: unit.at, to };
}
