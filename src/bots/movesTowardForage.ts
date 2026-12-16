import type { ForageType } from "../shared/ForageType";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";
import { faceUpHexAt } from "./faceUpHexAt";
import { freeNeighbours } from "./freeNeighbours";
import { mayEnterHex } from "./mayEnterHex";
import { movableUnits } from "./movableUnits";
import { neighboursOfKind } from "./neighboursOfKind";

type Approach = {
  readonly move: GameIntent;
  readonly steps: number;
};

function isForageTarget(view: PlayerView, at: HexKey, forage: ForageType): boolean {
  const hex = faceUpHexAt(view, at);
  return (
    hex !== undefined &&
    hex.forage === forage &&
    hex.exhaustedBy === null &&
    !hex.isRecovered &&
    !hex.eventSpots.includes("Inhospitable")
  );
}

type Route = {
  readonly first: HexKey;
  readonly steps: number;
};

type Frontier = ReadonlyArray<{ readonly at: HexKey; readonly first: HexKey }>;

function routesFrom(
  view: PlayerView,
  tribe: TribeView,
  unit: UnitView,
): ReadonlyMap<HexKey, Route> {
  const occupied = new Set(view.tribes.flatMap((other) => other.units.map(({ at }) => at)));
  function onward(at: HexKey): ReadonlyArray<HexKey> {
    return neighboursOfKind(at, view, "face_up").filter(
      (key) => !occupied.has(key) && mayEnterHex(view, tribe, key),
    );
  }
  let reached: ReadonlyMap<HexKey, Route> = new Map();
  let frontier: Frontier = freeNeighbours(view, tribe, unit.at).map((at) => ({ at, first: at }));
  for (let steps = 1; frontier.length > 0; steps += 1) {
    const known = reached;
    const fresh = frontier.filter(
      ({ at }, index) =>
        at !== unit.at &&
        !known.has(at) &&
        frontier.findIndex((other) => other.at === at) === index,
    );
    reached = new Map([
      ...known,
      ...fresh.map(({ at, first }): [HexKey, Route] => [at, { first, steps }]),
    ]);
    frontier = fresh.flatMap(({ at, first }) => onward(at).map((key) => ({ at: key, first })));
  }
  return reached;
}

function approachOf(
  view: PlayerView,
  tribe: TribeView,
  unit: UnitView,
  forage: ForageType,
): Approach | undefined {
  const nearest = [...routesFrom(view, tribe, unit)]
    .filter(([at]) => isForageTarget(view, at, forage))
    .reduce<Route | undefined>(
      (best, [, route]) => (best === undefined || route.steps < best.steps ? route : best),
      undefined,
    );
  return nearest === undefined
    ? undefined
    : { move: { type: "move", from: unit.at, to: nearest.first }, steps: nearest.steps };
}

export function movesTowardForage(
  view: PlayerView,
  tribe: TribeView,
  forage: ForageType,
): ReadonlyArray<GameIntent> {
  const approaches = movableUnits(tribe)
    .filter((unit) => unit.kind !== "Warrior" && !isForageTarget(view, unit.at, forage))
    .flatMap((unit) => approachOf(view, tribe, unit, forage) ?? []);
  const fewest = Math.min(...approaches.map(({ steps }) => steps));
  return approaches.filter(({ steps }) => steps === fewest).map(({ move }) => move);
}
