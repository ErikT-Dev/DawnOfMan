import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

function cards(): ReadonlyArray<HTMLElement> {
  return within(screen.getByRole("list", { name: "Tribes" })).getAllByRole("listitem");
}

function takenBackOnCards(): ReadonlyArray<string | null> {
  return cards().map((card) => within(card).queryByText(/^Took back/u)?.textContent ?? null);
}

function openOnTurnOfBob(): (change: Partial<PlayerView>) => void {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  let stateVersion = 0;
  return (change) => {
    stateVersion += 1;
    deliverView(rooms, { ...sampleView(stateVersion), turn: 2, ...change });
  };
}

describe("the actions taken back in a turn", () => {
  it("are counted on the card of the tribe whose turn it is", () => {
    const show = openOnTurnOfBob();
    show({ takenBackCount: 0 });
    expect(takenBackOnCards()).toEqual([null, null]);
    show({ takenBackCount: 1 });
    expect(takenBackOnCards()).toEqual([null, "Took back 1 action"]);
    show({ takenBackCount: 12 });
    expect(takenBackOnCards()).toEqual([null, "Took back 12 actions"]);
    show({ turn: 1, takenBackCount: 0 });
    expect(takenBackOnCards()).toEqual([null, null]);
  });

  it("are announced in a place that is there without them too", () => {
    const show = openOnTurnOfBob();
    show({ takenBackCount: 1 });
    const words = screen.getByText("Took back 1 action");
    expect(words.getAttribute("aria-live")).toBe("polite");
    show({ takenBackCount: 0 });
    expect(words.isConnected).toBe(true);
    expect(words.textContent).toBe("");
    show({ takenBackCount: 2 });
    expect(words.textContent).toBe("Took back 2 actions");
  });

  it("are no longer shown once the match is over", () => {
    const show = openOnTurnOfBob();
    show({ takenBackCount: 1, winners: [2] });
    expect(takenBackOnCards()).toEqual([null, null]);
  });
});
