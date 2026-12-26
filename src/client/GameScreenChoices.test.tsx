import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../shared/ReasonCode";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { tileButtonNames } from "./testing/tileButtonNames";
import { withTileChoices } from "./testing/withTileChoices";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function viewWithChoice(choice: WaitingChoice): PlayerView {
  return {
    ...sampleView(1),
    tribes: [sampleTribe(1, ["0,0", "1,0"]), sampleTribe(2, [])],
    waitingChoice: choice,
  };
}

function reject(rooms: FakeGameRooms, reason: ReasonCode): void {
  act(() => {
    rooms.room.deliver({
      type: "rejected",
      protocolVersion: PROTOCOL_VERSION,
      actionId: FIRST_ACTION,
      reason,
    });
  });
}

function buttonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .getAllByRole("button")
    .map((button) => button.textContent);
}

describe("GameScreen board actions and waiting choices", () => {
  it("turns Influence into craft from the player's own board", () => {
    const rooms = openWithView(sampleView(1));
    const board = screen.getByRole("region", { name: "Your board" });
    fireEvent.click(within(board).getByRole("button", { name: "Turn 1 Influence into craft" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "influence_to_craft", stateVersion: 1 }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Turning Influence into craft.");
  });

  it("spends experience on a box, with a held resource to give up when the pool is full", () => {
    const rooms = openWithView(sampleView(1));
    const giveUp = screen.getByRole("combobox", { name: "Give up when the pool is full" });
    expect(
      within(giveUp)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual(["Nothing", "Opportunity", "Culture", "Production"]);
    expect(buttonNames("Experience boxes")).toEqual([
      "Spend 1 experience",
      "Spend 3 experience",
      "Spend 5 experience",
      "Spend 10 experience",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Spend 5 experience" }));
    fireEvent.change(giveUp, { target: { value: "Culture" } });
    fireEvent.click(screen.getByRole("button", { name: "Spend 3 experience" }));
    const [first, second] = rooms.room.sentMessages();
    expect(first).toEqual(expect.objectContaining({ type: "spend_experience", box: 5 }));
    expect(first).not.toHaveProperty("makeRoom");
    expect(second).toEqual(
      expect.objectContaining({ type: "spend_experience", box: 3, makeRoom: "Culture" }),
    );
  });

  it("clears the marks and shows a refused box, cost and full pool in words", () => {
    const rooms = openWithView(sampleView(1));
    fireEvent.click(screen.getByRole("button", { name: "Clear the marks" }));
    expect(rooms.room.sentMessages()).toEqual([expect.objectContaining({ type: "clear_marks" })]);
    expect(screen.getByRole("status").textContent).toBe("Clearing the marks.");
    for (const reason of ["box_marked", "cannot_pay", "pool_full"] as const) {
      reject(rooms, reason);
      expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS[reason]);
    }
  });

  it("shows the board actions only on the player's own board", () => {
    openWithView(sampleView(1));
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    const board = screen.getByRole("region", { name: "Bob's board" });
    expect(within(board).queryByRole("button", { name: "Clear the marks" })).toBeNull();
    expect(screen.queryByRole("list", { name: "Experience boxes" })).toBeNull();
  });

  it("asks the player to choose a unit to lose and sends the unit chosen", () => {
    const rooms = openWithView(viewWithChoice({ kind: "lose_unit", by: 1 }));
    expect(screen.getByRole("heading", { name: "Choose a unit to lose" })).toBeDefined();
    expect(tileButtonNames()).toEqual([
      "Lose this: Human in Forest",
      "Lose this: Human in Meadows",
    ]);
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
    expect(screen.queryByRole("list", { name: "Experience boxes" })).toBeNull();
    pressButton("Lose this: Human in Meadows");
    expect(rooms.room.sentMessages()).toEqual([]);
    pressButton("Lose: Human in Meadows");
    expect(tileButtonNames()).toEqual([]);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "lose_unit", at: "1,0" }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Choosing the unit to lose.");
  });

  it("asks the player to give up a held resource for the Idea, or to let it go", () => {
    const rooms = openWithView(viewWithChoice({ kind: "make_room", by: 1, resource: "Idea" }));
    expect(screen.getByRole("heading", { name: "Make room for the Idea" })).toBeDefined();
    expect(buttonNames("Resources to give up")).toEqual([
      "Give up Opportunity",
      "Give up Culture",
      "Give up Production",
      "Let the Idea go",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Give up Culture" }));
    fireEvent.click(screen.getByRole("button", { name: "Let the Idea go" }));
    const [first, second] = rooms.room.sentMessages();
    expect(first).toEqual(expect.objectContaining({ type: "make_room", makeRoom: "Culture" }));
    expect(second).toEqual(expect.objectContaining({ type: "make_room" }));
    expect(second).not.toHaveProperty("makeRoom");
  });

  it("tells the other players whose choice waits without offering it to them", () => {
    const rooms = openWithView({ ...viewWithChoice({ kind: "lose_unit", by: 2 }), turn: 2 });
    expect(
      screen.getByText("Bob's Health reached 0: Bob is choosing a unit to lose."),
    ).toBeDefined();
    expect(tileButtonNames()).toEqual([]);
    deliverView(rooms, {
      ...viewWithChoice({ kind: "make_room", by: 2, resource: "Idea" }),
      stateVersion: 2,
      turn: 2,
    });
    expect(
      screen.getByText(
        "Bob's pool is full: Bob is choosing whether to give up a resource for the Idea.",
      ),
    ).toBeDefined();
    expect(screen.queryByRole("list", { name: "Resources to give up" })).toBeNull();
  });
  it("asks the attacked player in another player's turn to choose an escape and sends the path", () => {
    const view: PlayerView = {
      ...viewWithChoice({ kind: "escape", by: 1, at: "0,0", paths: [["0,1", "1,0"]] }),
      turn: 2,
    };
    const rooms = openWithView(
      withTileChoices(view, { escape: [{ at: "1,0", path: ["0,1", "1,0"] }] }),
    );
    expect(screen.getByRole("heading", { name: "Choose where your unit escapes" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
    pressButton("Map hex 0,0");
    expect(tileButtonNames()).toEqual(["Escape here: Human in Meadows"]);
    pressButton("Escape here: Human in Meadows");
    pressButton("Escape: Human in Meadows");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "escape", path: ["0,1", "1,0"] }),
    ]);
    expect(tileButtonNames()).toEqual([]);
    reject(rooms, "not_neighbouring");
    expect(tileButtonNames()).toEqual(["Escape here: Human in Meadows"]);
  });

  it("tells the attacker that the attacked player chooses the escape without offering it", () => {
    openWithView(viewWithChoice({ kind: "escape", by: 2, at: "1,0", paths: [["2,0", "3,0"]] }));
    expect(
      screen.getByText("Bob's unit was attacked: Bob is choosing where it escapes to."),
    ).toBeDefined();
    expect(tileButtonNames()).toEqual([]);
  });
});
