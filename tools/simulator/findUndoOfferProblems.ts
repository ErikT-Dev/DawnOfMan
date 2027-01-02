import { apply } from "../../src/rules/apply.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { isOutOfTime } from "../../src/rules/isOutOfTime.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

export function findUndoOfferProblems(
  state: GameState,
  view: PlayerView,
  now: number,
): ReadonlyArray<InvariantFinding> {
  const by = view.seat;
  if (state.winners !== null || state.closedAt !== null || isOutOfTime(state, by, now)) {
    return [];
  }
  const isOffered = view.own.actionChecks.undo.kind === "possible";
  const isAccepted = apply(state, { type: "undo", by, receivedAt: now }).ok;
  return isOffered === isAccepted
    ? []
    : [
        {
          id: "undo-takes-back-nothing-known",
          problem: `seat ${String(by)}'s view ${isOffered ? "offers" : "does not offer"} an Undo that is ${isAccepted ? "" : "not "}accepted`,
        },
      ];
}
