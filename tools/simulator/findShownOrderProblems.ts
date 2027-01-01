import type { GameState } from "../../src/rules/GameState.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

function placesOf(pieces: ReadonlyArray<{ readonly at: string }>): string {
  return pieces.map(({ at }) => at).join(" ");
}

export function findShownOrderProblems(
  state: GameState,
  heldViews: ReadonlyMap<Seat, PlayerView>,
): ReadonlyArray<InvariantFinding> {
  return [...heldViews].flatMap(([viewer, view]) =>
    view.tribes
      .filter((shown) =>
        state.tribes.some(
          ({ seat, units, settlements }) =>
            seat === shown.seat &&
            (placesOf(units) !== placesOf(shown.units) ||
              placesOf(settlements) !== placesOf(shown.settlements)),
        ),
      )
      .map(({ seat }) => ({
        id: "views-hide-hidden-information",
        problem: `seat ${String(viewer)}'s view lists seat ${String(seat)}'s units or settlements in another order than they came`,
      })),
  );
}
