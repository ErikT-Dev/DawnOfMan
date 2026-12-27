import { apply } from "../../src/rules/apply.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { hexNeighbours } from "../../src/rules/hexNeighbours.ts";
import { isHexInSight } from "../../src/rules/isHexInSight.ts";
import { isOutOfTime } from "../../src/rules/isOutOfTime.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import type { HexKey } from "../../src/shared/HexKey.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

const ID = "views-hide-the-shoreline";
const ANSWER = "hex_face_down";

function placesOutOfSight(state: GameState): ReadonlyArray<ReadonlyArray<HexKey>> {
  const landPlaces = new Set(state.hexes.map(({ at }) => at));
  const seaPlaces = new Set(state.hexes.flatMap(({ at }) => hexNeighbours(at)));
  const land = state.hexes.filter(({ isFaceUp }) => !isFaceUp).map(({ at }) => at);
  const sea = [...seaPlaces].filter((at) => !landPlaces.has(at));
  return [land, sea].map((places) => places.filter((at) => !isHexInSight(state.hexes, at)));
}

function intentsAimedAt(at: HexKey, unit: HexKey): ReadonlyArray<GameIntent> {
  return [
    { type: "exhaust", at },
    { type: "recover", at },
    { type: "move", from: unit, to: at },
    { type: "start_scouting", unit, at },
    { type: "domesticate", kind: "animals", unit, at },
  ];
}

export function findOutOfSightAnswers(
  state: GameState,
  now: number,
  stepNumber: number,
  answerTo: typeof apply = apply,
): ReadonlyArray<InvariantFinding> {
  const by = state.waitingChoice?.by ?? state.turn;
  if (state.winners !== null || state.closedAt !== null || isOutOfTime(state, by, now)) {
    return [];
  }
  const unit = state.tribes.find(({ seat }) => seat === by)?.units[0]?.at ?? "0,0";
  return placesOutOfSight(state)
    .flatMap((places) => places[stepNumber % places.length] ?? [])
    .flatMap((at) =>
      intentsAimedAt(at, unit).flatMap((intent) => {
        const result = answerTo(state, { ...intent, by, receivedAt: now });
        const answer = result.ok ? "accepted" : result.error;
        return answer === ANSWER
          ? []
          : [{ id: ID, problem: `${intent.type} aimed out of sight at ${at} got ${answer}` }];
      }),
    );
}
