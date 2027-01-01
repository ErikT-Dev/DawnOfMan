import { describe, expect, it } from "vitest";
import { createMatch } from "../../src/rules/createMatch.ts";
import { viewFor } from "../../src/rules/viewFor.ts";
import type { ActionCheck } from "../../src/shared/ActionCheck.ts";
import type { ActionChecks } from "../../src/shared/ActionChecks.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { findOfferedActionProblems } from "./findOfferedActionProblems.ts";

const { state } = createMatch(2, 1, 0);
const view = viewFor(state, state.turn, 0);
const POSSIBLE: ActionCheck = { kind: "possible" };

function problemsWith(change: Partial<ActionChecks>): string {
  const actionChecks = { ...view.own.actionChecks, ...change };
  const changed: PlayerView = { ...view, own: { ...view.own, actionChecks } };
  return findOfferedActionProblems(state, changed, 0)
    .map(({ id, problem }) => `${id}: ${problem}`)
    .join("\n");
}

describe("the check of what a view offers", () => {
  it("finds nothing wrong in the views of a match as it starts", () => {
    const problems = state.tribes.flatMap(({ seat }) =>
      findOfferedActionProblems(state, viewFor(state, seat, 0), 0),
    );
    expect(problems).toEqual([]);
  });

  it("finds an action offered that is refused and one greyed out that is accepted", () => {
    expect(problemsWith({ recover: POSSIBLE })).toContain(
      'offered-actions-are-legal: seat 1: recover is shown as {"kind":"possible"}, but is not accepted',
    );
    expect(problemsWith({ endTurn: { kind: "refused", reason: "no_target" } })).toContain(
      'end_turn is shown as {"kind":"refused","reason":"no_target"}, but is accepted',
    );
  });

  it("finds a unit said to be able to act that is not the player's to use", () => {
    const units = view.own.actionChecks.units.map((unit) => ({
      ...unit,
      unit: "40,0" as const,
      canAct: true,
      actions: [],
    }));
    expect(problemsWith({ units })).toContain("is said to be able to act");
  });

  it("finds a reason that changes with what lies under the face-down hexes", () => {
    expect(problemsWith({ takeCards: [] })).toContain("what lies under a face-down hex");
  });

  it("checks nothing once the match is over", () => {
    expect(findOfferedActionProblems({ ...state, winners: [1] }, view, 0)).toEqual([]);
  });
});
