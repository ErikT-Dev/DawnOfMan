import { describe, expect, it } from "vitest";
import type { HeldCard } from "../shared/HeldCard";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

function held(card: number, discovered: ReadonlyArray<string> = []): HeldCard {
  return { card, discovered, mastered: [], chosen: {} };
}

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "5,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }], resources: { Idea: 1 }, ...first },
      2: { units: [{ at: "5,0" }] },
    },
  });
}

function rejectionOf(state: GameState, action: GameAction): string | undefined {
  const applied = apply(state, action);
  return applied.ok ? undefined : applied.error;
}

describe("discovering techs", () => {
  it("discovers a single tech while two or more are left to discover", () => {
    const applied = apply(stateWith({ action: 2, cards: [held(1)] }), {
      type: "discover", by: 1, receivedAt: 0, techs: ["Learning"],
    });
    const tribe = applied.ok ? applied.value.tribes.find(({ seat }) => seat === 1) : undefined;
    expect([tribe?.cards, tribe?.resources.Idea, tribe?.action]).toEqual([[held(1, ["Learning"])], 0, 1]);
  });

  it("refuses two techs, also when each could be discovered alone", () => {
    const state = stateWith({ cards: [held(1)] });
    const techs = ["Learning", "Curiosity"];
    expect(rejectionOf(state, { type: "discover", by: 1, receivedAt: 0, techs })).toBe("invalid_choice");
  });

  it("refuses the same tech named twice", () => {
    const state = stateWith({ cards: [held(1)] });
    const action: GameAction = { type: "discover", by: 1, receivedAt: 0, techs: ["Learning", "Learning"] };
    expect(rejectionOf(state, action)).toBe("invalid_choice");
  });

  it("refuses three techs", () => {
    const state = stateWith({ cards: [held(1)] });
    const techs = ["Learning", "Curiosity", "Scanning Nature"];
    expect(rejectionOf(state, { type: "discover", by: 1, receivedAt: 0, techs })).toBe("invalid_choice");
  });

  it("refuses an option that is not printed on the tech", () => {
    const state = stateWith({ cards: [held(29)] });
    const action: GameAction = {
      type: "discover",
      by: 1, receivedAt: 0,
      techs: ["Shamanism"],
      choices: { Shamanism: "Health +1 Health" },
    };
    expect(rejectionOf(state, action)).toBe("invalid_choice");
  });

  it("refuses a choice for a tech that offers none", () => {
    const state = stateWith({ cards: [held(1)] });
    const action: GameAction = {
      type: "discover",
      by: 1, receivedAt: 0,
      techs: ["Learning"],
      choices: { Learning: "Culture +1 Culture" },
    };
    expect(rejectionOf(state, action)).toBe("invalid_choice");
  });

  it("refuses a choice for a tech not discovered in the step", () => {
    const state = stateWith({ cards: [held(29)] });
    const action: GameAction = {
      type: "discover",
      by: 1, receivedAt: 0,
      techs: ["Psychedelics"],
      choices: { Psychedelics: "Health +1 Health", Shamanism: "Culture +1 Culture" },
    };
    expect(rejectionOf(state, action)).toBe("invalid_choice");
  });

  it("refuses a discovery without an Action left", () => {
    const state = stateWith({ action: 0, cards: [held(1)] });
    expect(rejectionOf(state, { type: "discover", by: 1, receivedAt: 0, techs: ["Learning"] })).toBe(
      "cannot_pay",
    );
  });

  it("adds a part already unlocked only once", () => {
    const state = stateWith({ unlocked: ["trade"], cards: [held(17)] });
    const applied = apply(state, { type: "discover", by: 1, receivedAt: 0, techs: ["Counting"] });
    const tribe = applied.ok ? applied.value.tribes.find(({ seat }) => seat === 1) : undefined;
    expect(tribe?.unlocked).toEqual(["trade"]);
  });
});
