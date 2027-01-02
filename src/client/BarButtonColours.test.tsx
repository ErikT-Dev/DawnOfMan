import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import type { TribeView } from "../shared/TribeView";
import type { UnitView } from "../shared/UnitView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openDiscoveries } from "./testing/openDiscoveries";
import { openGameScreen } from "./testing/openGameScreen";
import { withActionsRefused } from "./testing/withActionsRefused";

const TURN_DONE = "All your units are tapped and you have no Idea left.";
const IDEA_TO_USE = "You have an Idea to use.";
const TAPPED: UnitView = { kind: "Human", at: "0,0", movesUsed: 1, isTapped: true, isNew: false };
const UNTAPPED: UnitView = { ...TAPPED, movesUsed: 0, isTapped: false };
const NEW: UnitView = { ...UNTAPPED, at: "1,0", isNew: true };

type ShownTribe = {
  readonly units?: ReadonlyArray<UnitView>;
  readonly ideas?: number;
  readonly changes?: Partial<TribeView>;
};

function viewOf({ units = [UNTAPPED], ideas = 0, changes = {} }: ShownTribe): PlayerView {
  const { resources } = sampleTribe(1, []);
  const own = sampleTribe(1, [], {
    units,
    resources: { ...resources, Idea: ideas },
    settlements: [{ at: "1,0", level: "village" }],
    ...changes,
  });
  return { ...sampleView(1), tribes: [own, sampleTribe(2, [])] };
}

function show(view: PlayerView): void {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
}

function spokenAbout(name: RegExp): string {
  const button = screen.getByRole("button", { name });
  const id = button.getAttribute("aria-describedby");
  return id === null ? "" : (document.getElementById(id)?.textContent ?? "");
}

describe("the End turn button", () => {
  it("says the turn is done when every unit is tapped and no Idea is left", () => {
    show(viewOf({ units: [TAPPED] }));
    expect(spokenAbout(/^End turn$/)).toBe(TURN_DONE);
  });

  it("leaves out a unit created this turn", () => {
    show(viewOf({ units: [TAPPED, NEW] }));
    expect(spokenAbout(/^End turn$/)).toBe(TURN_DONE);
  });

  it.each([
    { when: "a unit is untapped", view: viewOf({ units: [TAPPED, { ...UNTAPPED, at: "1,0" }] }) },
    { when: "an Idea is left", view: viewOf({ units: [TAPPED], ideas: 1 }) },
  ])("is as usual while $when", ({ view }) => {
    show(view);
    expect(spokenAbout(/^End turn$/)).toBe("");
  });

  it("says why it cannot be used in another player's turn", () => {
    show(withActionsRefused({ ...viewOf({ units: [TAPPED] }), turn: 2 }, "not_your_turn"));
    expect(spokenAbout(/^End turn$/)).toBe("It is not your turn.");
  });
});

describe("the Discoveries button", () => {
  it("says there is an Idea to use, also in another player's turn and while its window is open", () => {
    show({ ...viewOf({ ideas: 2 }), turn: 2 });
    expect(spokenAbout(/^Discoveries/)).toBe(IDEA_TO_USE);
    openDiscoveries();
    expect(spokenAbout(/^Discoveries/)).toBe(IDEA_TO_USE);
  });

  it.each([
    { when: "without an Idea", view: viewOf({}) },
    {
      when: "after the match",
      view: { ...viewOf({ ideas: 1 }), winners: [1] } satisfies PlayerView,
    },
    { when: "for a player who has left", view: viewOf({ ideas: 1, changes: { hasLeft: true } }) },
  ])("is as usual $when", ({ view }) => {
    show(view);
    expect(spokenAbout(/^Discoveries/)).toBe("");
  });
});
