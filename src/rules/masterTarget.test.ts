import { describe, expect, it } from "vitest";
import type { HeldCard } from "../shared/HeldCard";
import type { MasterTarget } from "../shared/MasterTarget";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";
import type { Tribe } from "./Tribe";

function held(card: number, discovered: ReadonlyArray<string>, mastered: ReadonlyArray<string> = []): HeldCard {
  return { card, discovered, mastered, chosen: {} };
}

function stateWith(first: GivenTribe): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "5,0", hex: 20 },
    ],
    tribes: {
      1: { units: [{ at: "0,0" }], resources: { Production: 2 }, ...first },
      2: { units: [{ at: "5,0" }] },
    },
  });
}

function mastering(state: GameState, target: MasterTarget): GameState | string {
  const applied = apply(state, { type: "master", target, by: 1, receivedAt: 0 });
  return applied.ok ? applied.value : applied.error;
}

function firstTribe(outcome: GameState | string): Tribe | string {
  if (typeof outcome === "string") {
    return outcome;
  }
  return outcome.tribes.find(({ seat }) => seat === 1) ?? "no tribe";
}

describe("mastering", () => {
  it("refuses a Master tech that is not discovered yet", () => {
    const state = stateWith({ cards: [held(9, [])] });
    expect(mastering(state, { kind: "tech", tech: "Eating Earth" })).toBe("nothing_to_master");
  });

  it("refuses a tech whose effect needs no mastering", () => {
    const state = stateWith({ cards: [held(1, ["Learning"])] });
    expect(mastering(state, { kind: "tech", tech: "Learning" })).toBe("nothing_to_master");
  });

  it("refuses a card whose techs are not all discovered", () => {
    const state = stateWith({ cards: [held(1, ["Learning", "Curiosity"])] });
    expect(mastering(state, { kind: "card", card: 1 })).toBe("nothing_to_master");
  });

  it("refuses a card the tribe does not hold", () => {
    expect(mastering(stateWith({}), { kind: "card", card: 1 })).toBe("nothing_to_master");
  });

  it("refuses age 0, which unlocks nothing", () => {
    expect(mastering(stateWith({ complete: [1] }), { kind: "age", age: 0 })).toBe(
      "nothing_to_master",
    );
  });

  it("refuses a mastering without an Action", () => {
    const state = stateWith({ action: 0, complete: [16] });
    expect(mastering(state, { kind: "age", age: 1 })).toBe("cannot_pay");
  });

  it("masters a tech a second time on a card already complete", () => {
    const techs = ["Stone Circle", "Tomb", "Burial Rites"];
    const state = stateWith({ action: 2, cards: [held(31, techs, ["Stone Circle"])] });
    const completed = mastering(state, { kind: "tech", tech: "Tomb" });
    const tribe = firstTribe(
      typeof completed === "string"
        ? completed
        : mastering(completed, { kind: "tech", tech: "Stone Circle" }),
    );
    expect(typeof tribe === "string" ? tribe : tribe.complete).toEqual([
      held(31, techs, ["Stone Circle", "Tomb", "Stone Circle"]),
    ]);
  });

  it("keeps a card held until its last Master tech is mastered", () => {
    const state = stateWith({ cards: [held(31, ["Stone Circle", "Tomb", "Burial Rites"])] });
    const tribe = firstTribe(mastering(state, { kind: "tech", tech: "Stone Circle" }));
    expect(typeof tribe === "string" ? tribe : tribe.cards.length).toBe(1);
  });
});
