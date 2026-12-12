import type { ServerMessage } from "../../src/shared/ServerMessage.ts";
import type { HiddenFromSeat } from "./HiddenFromSeat.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

const ID = "views-hide-hidden-information";

function faceDownHexesShown(message: ServerMessage, hidden: HiddenFromSeat): ReadonlyArray<string> {
  if (message.type !== "view") {
    return [];
  }
  return message.view.hexes
    .filter((shown) => hidden.state.hexes.some((hex) => hex.at === shown.at && !hex.isFaceUp))
    .map((shown) => `the face-down hex ${shown.at}`);
}

export function findLeaks(
  message: ServerMessage,
  hidden: HiddenFromSeat,
): ReadonlyArray<InvariantFinding> {
  const text = JSON.stringify(message);
  const leaks = [
    ...(text.includes('"seed"') ? [`the seed ${String(hidden.seed)}`] : []),
    ...hidden.otherTokens
      .filter((token) => text.includes(token))
      .map(() => "another player's token"),
    ...faceDownHexesShown(message, hidden),
  ];
  return leaks.map((leak) => ({
    id: ID,
    problem: `a ${message.type} message to seat ${String(hidden.seat)} holds ${leak}`,
  }));
}
