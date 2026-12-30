import type { GameState } from "../../src/rules/GameState.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

function sortedText(ids: ReadonlyArray<number>): string {
  return [...ids].sort((first, second) => first - second).join(", ");
}

export function findOrderProblems(state: GameState): ReadonlyArray<InvariantFinding> {
  return state.tribes.flatMap(({ seat, units, settlements, pieceOrder }) => {
    const present = sortedText([...units, ...settlements].map(({ id }) => id));
    const ordered = sortedText(pieceOrder);
    return ordered === present
      ? []
      : [
          {
            id: "order-holds-every-piece",
            problem: `seat ${String(seat)} has the pieces ${present} and an order of ${ordered}`,
          },
        ];
  });
}
