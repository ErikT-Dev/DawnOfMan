import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { ScoutIntent } from "../shared/ScoutIntent";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";
import { answerWaitingChoice } from "./answerWaitingChoice";
import { chooseTrackIntent } from "./chooseTrackIntent";
import { pickOne } from "./pickOne";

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
const TRACK_BEFORE_END_SHARE = 0.5;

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

function trackIntentOrEndTurn(tribe: TribeView | undefined, random: () => number): GameIntent {
  const track = random() < TRACK_BEFORE_END_SHARE ? chooseTrackIntent(tribe, random) : undefined;
  return track ?? { type: "end_turn" };
}

export function chooseRandomIntent(view: PlayerView, random: () => number): GameIntent {
  const tribe = ownTribe(view);
  const answer = answerWaitingChoice(view, tribe, random);
  if (answer !== undefined) {
    return answer;
  }
  const unit = pickOne(unmovedUnits(tribe), random);
  if (unit === undefined || random() < END_TURN_SHARE) {
    return trackIntentOrEndTurn(tribe, random);
  }
  const scout =
    random() < SCOUT_SHARE && canPayForScout(tribe) ? scoutFrom(unit, view, random) : undefined;
  if (scout !== undefined) {
    return scout;
  }
  const to = pickOne(neighboursOfKind(unit.at, view, "face_up"), random);
  return to === undefined ? { type: "end_turn" } : { type: "move", from: unit.at, to };
}
