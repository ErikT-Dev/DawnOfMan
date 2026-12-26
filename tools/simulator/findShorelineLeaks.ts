import { hexNeighbours } from "../../src/rules/hexNeighbours.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";

const QUOTED_PLACE = /"(-?\d+,-?\d+)"/gu;

export function findShorelineLeaks(
  message: ServerMessage,
  state: GameState,
): ReadonlyArray<string> {
  if (message.type.startsWith("chat")) {
    return [];
  }
  const faceUpPlaces =
    message.type === "view"
      ? message.view.hexes.filter(({ kind }) => kind === "face_up").map(({ at }) => at)
      : state.hexes.filter(({ isFaceUp }) => isFaceUp).map(({ at }) => at);
  const inSight = new Set<string>([...faceUpPlaces, ...faceUpPlaces.flatMap(hexNeighbours)]);
  const named = [...JSON.stringify(message).matchAll(QUOTED_PLACE)].flatMap(([, at]) => at ?? []);
  return [...new Set(named)]
    .filter((at) => !inSight.has(at))
    .map((at) => `the place ${at}, which is out of sight`);
}
