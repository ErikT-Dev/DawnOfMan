import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ScoutingView } from "../shared/ScoutingView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { hexNeighbours } from "./hexNeighbours";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { pressInList } from "./testing/pressInList";
import { selectInTribe } from "./testing/selectInTribe";
import { whyNotOf } from "./testing/whyNotOf";
import { withActionsRefused } from "./testing/withActionsRefused";
import { withTileChoices } from "./testing/withTileChoices";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");
const UNIT = "Human in Forest";
const NOTHING_TO_SCOUT = "There is no tile to scout next to this unit.";
const UNCOVER = "Uncover: undiscovered tile";
const FIRST_SENTENCE = "Click one of the glowing tiles next to your Human.";

function viewWithFog(faceDown: ReadonlyArray<HexKey>, hexesPerScouting = 2): PlayerView {
  const view = sampleView(1);
  const scout = hexNeighbours("0,0").filter((at) => faceDown.includes(at));
  return withTileChoices(
    {
      ...view,
      hexes: [...view.hexes, ...faceDown.map((at) => ({ kind: "face_down" as const, at }))],
      own: { ...view.own, hexesPerScouting },
    },
    { units: { "0,0": { scout } } },
  );
}

function viewWithFogButNoScouting(change: Partial<PlayerView> = {}): PlayerView {
  return withTileChoices({ ...viewWithFog(["-1,0"]), ...change }, {});
}

function underWay(scouting: Partial<ScoutingView>, hexesPerScouting = 2): PlayerView {
  const view = withActionsRefused(viewWithFog(["0,-1"], hexesPerScouting), "choice_waiting");
  const started = {
    unit: "0,0",
    opened: [],
    canUncover: [],
    canEnter: [],
    cannotEnter: [],
  } as const;
  return { ...view, own: { ...view.own, scouting: { ...started, ...scouting } } };
}

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function answerFirstAction(rooms: FakeGameRooms, reason: "cannot_pay" | null): void {
  const answer = { protocolVersion: PROTOCOL_VERSION, actionId: FIRST_ACTION };
  act(() => {
    rooms.room.deliver(
      reason === null ? { type: "accepted", ...answer } : { type: "rejected", reason, ...answer },
    );
  });
}

function tileButtons(): ReadonlyArray<string | null> {
  return within(screen.getByRole("list", { name: "Tiles to choose" }))
    .queryAllByRole("button")
    .map((button) => button.getAttribute("aria-label"));
}

function steps(): ReadonlyArray<string | null> {
  return within(screen.getByRole("list", { name: "Steps" }))
    .getAllByRole("listitem")
    .map((step) => {
      const name = step.getAttribute("aria-label");
      return step.getAttribute("aria-current") === "step" ? `now: ${name ?? ""}` : name;
    });
}

function sentence(): string {
  return screen.getByRole("status", { name: "Choosing a tile" }).textContent;
}

function lastSent(rooms: FakeGameRooms): unknown {
  return rooms.room.sentMessages().at(-1);
}

describe("scouting on the game screen", () => {
  it("uncovers two tiles with one click each and then moves with the button on the tile", () => {
    const rooms = openWithView(viewWithFog(["0,-1", "-1,0", "-2,0"]));
    selectInTribe(UNIT);
    pressButton("Scout");
    expect(steps()).toEqual(["now: Uncover a tile", "Uncover a second tile", "Move or stay"]);
    expect(sentence()).toBe(FIRST_SENTENCE);
    expect(tileButtons()).toEqual([UNCOVER, UNCOVER]);
    pressButton("Map hex -2,0");
    pressButton("Map hex 1,0");
    expect(rooms.room.sentMessages()).toEqual([]);
    pressButton("Map hex -1,0");
    expect(lastSent(rooms)).toMatchObject({ type: "start_scouting", unit: "0,0", at: "-1,0" });
    expect(tileButtons()).toEqual([]);
    answerFirstAction(rooms, null);

    deliverView(rooms, underWay({ opened: ["1,0"], canUncover: ["0,-1"] }));
    expect(steps()).toEqual(["Uncover a tile, done", "now: Uncover a second tile", "Move or stay"]);
    expect(sentence()).toBe(
      "You found Meadows. Now click one more glowing tile next to your Human.",
    );
    pressButton(UNCOVER);
    expect(lastSent(rooms)).toMatchObject({ type: "uncover", at: "0,-1" });
  });

  it("moves onto an uncovered tile with one click", () => {
    const rooms = openWithView(underWay({ opened: ["0,-1", "1,0"], canEnter: ["1,0"] }));
    expect(steps()).toEqual([
      "Uncover a tile, done",
      "Uncover a second tile, done",
      "now: Move or stay",
    ]);
    expect(sentence()).toBe(
      "You found Meadows. Click a tile you uncovered to move there, or stay where you are.",
    );
    expect(tileButtons()).toEqual(["Move: Meadows with grains", "Stay: Human in Forest"]);
    pressButton("Map hex 1,0");
    expect(lastSent(rooms)).toMatchObject({ type: "finish_scouting", moveTo: "1,0" });
    deliverView(rooms, sampleView(1));
    expect(screen.queryByRole("region", { name: "Scouting" })).toBeNull();
  });

  it.each([
    { canEnter: ["1,0"], tile: "Map hex 1,0" },
    { canEnter: ["1,0"], tile: "Move: Meadows with grains" },
    { canEnter: [], tile: "Stay: Human in Forest" },
  ] as const)(
    "takes no last step with the second click of a double click on $tile",
    ({ canEnter, tile }) => {
      const rooms = openWithView(underWay({ canUncover: ["0,-1"] }));
      fireEvent.click(screen.getByRole("button", { name: UNCOVER }), { detail: 1 });
      answerFirstAction(rooms, null);
      deliverView(rooms, underWay({ opened: ["1,0"], canEnter }));
      const last = screen.getByRole("button", { name: tile });
      fireEvent.click(last, { detail: 2 });
      expect(rooms.room.sentMessages()).toEqual([expect.objectContaining({ type: "uncover" })]);
      fireEvent.click(last, { detail: 1 });
      expect(lastSent(rooms)).toMatchObject({ type: "finish_scouting" });
    },
  );

  it.each([
    { canEnter: ["1,0"], tile: "Move: Meadows with grains" },
    { canEnter: [], tile: "Stay: Human in Forest" },
  ] as const)("takes no last step with a key held down on $tile", ({ canEnter, tile }) => {
    const rooms = openWithView(underWay({ opened: ["1,0"], canEnter }));
    const last = screen.getByRole("button", { name: tile });
    for (const key of ["Enter", " "]) {
      expect(fireEvent.keyDown(last, { key, repeat: true })).toBe(false);
      expect(fireEvent.keyDown(last, { key })).toBe(true);
    }
    expect(fireEvent.keyDown(last, { key: "Tab", repeat: true })).toBe(true);
    fireEvent.click(last, { detail: 0 });
    expect(lastSent(rooms)).toMatchObject({ type: "finish_scouting" });
  });

  it("says why an uncovered tile is closed and lets the unit stay with one click", () => {
    const rooms = openWithView(
      underWay({ opened: ["1,0"], cannotEnter: [{ at: "1,0", why: "land" }] }),
    );
    const closed = screen.getByRole("list", { name: "Tiles that cannot be entered" });
    expect(closed.textContent).toBe("Meadows: closed");
    expect(steps()).toEqual(["Uncover a tile, done", "now: Move or stay"]);
    expect(sentence()).toBe(
      "You found Meadows. Your Human cannot enter that tile now, so let it stay where it is.",
    );
    deliverView(
      rooms,
      underWay({
        opened: ["1,0", "0,-1"],
        cannotEnter: [
          { at: "1,0", why: "storm" },
          { at: "0,-1", why: "straight_crossing" },
        ],
      }),
    );
    expect(closed.textContent).toBe("Storm: closedNo straight crossing");
    pressButton("Stay: Human in Forest");
    expect(lastSent(rooms)).toMatchObject({ type: "finish_scouting" });
    expect(lastSent(rooms)).not.toHaveProperty("moveTo");
  });

  it("shows one step more for a tech that adds a hex, and no more steps than tiles in the fog", () => {
    const rooms = openWithView(viewWithFog(["0,-1", "-1,0", "-1,1"], 3));
    selectInTribe(UNIT);
    pressButton("Scout");
    expect(steps()).toEqual([
      "now: Uncover a tile",
      "Uncover a second tile",
      "Uncover a third tile",
      "Move or stay",
    ]);
    deliverView(rooms, viewWithFog(["0,-1"], 3));
    expect(steps()).toEqual(["now: Uncover a tile", "Move or stay"]);
  });

  it("offers no other unit and no way to cancel while a scouting is under way, with End turn and Scout greyed out", () => {
    openWithView({
      ...underWay({ opened: ["1,0"] }),
      tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["1,0"])],
    });
    expect(screen.getByRole("region", { name: "Scouting" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "Cancel" })).toBeNull();
    for (const name of ["End turn", "Scout"]) {
      expect(whyNotOf(name)).toBe("A scouting or a choice must be finished first.");
    }
    expect(screen.queryByRole("list", { name: "Your tribe" })).toBeNull();
    fireEvent.keyDown(document.body, { key: "Escape" });
    pressButton("Bob's board");
    pressInList("Units", "Human in Meadows");
    expect(screen.getByRole("region", { name: "Scouting" })).toBeDefined();
    expect(screen.queryByRole("region", { name: "Human in Meadows" })).toBeNull();
  });

  it("greys out Scout away from the fog and cancels before the first tile, by button or Escape", () => {
    const rooms = openWithView(sampleView(1));
    selectInTribe(UNIT);
    expect(whyNotOf("Scout")).toBe(NOTHING_TO_SCOUT);
    deliverView(rooms, viewWithFog(["-1,0"]));
    const ways = [
      () => {
        pressButton("Cancel");
      },
      () => fireEvent.keyDown(document.body, { key: "Escape" }),
    ];
    for (const cancel of ways) {
      pressButton("Scout");
      expect(sentence()).toBe(FIRST_SENTENCE);
      cancel();
      expect(screen.queryByRole("region", { name: "Scouting" })).toBeNull();
    }
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("greys out Scout next to the fog while the view says the unit cannot scout", () => {
    const rooms = openWithView(viewWithFogButNoScouting());
    selectInTribe(UNIT);
    pressButton("Scout");
    expect(screen.queryByRole("region", { name: "Scouting" })).toBeNull();
    expect(whyNotOf("Scout")).toBe(NOTHING_TO_SCOUT);
    deliverView(rooms, viewWithFog(["-1,0"]));
    pressButton("Scout");
    expect(tileButtons()).toEqual([UNCOVER]);
    deliverView(rooms, viewWithFogButNoScouting());
    expect(screen.queryByRole("region", { name: "Scouting" })).toBeNull();
    expect(whyNotOf("Scout")).toBe(NOTHING_TO_SCOUT);
  });

  it("says in words why a scouting is refused and lets the player try again", () => {
    const rooms = openWithView(viewWithFog(["-1,0"]));
    selectInTribe(UNIT);
    pressButton("Scout");
    pressButton(UNCOVER);
    answerFirstAction(rooms, "cannot_pay");
    expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS.cannot_pay);
    expect(tileButtons()).toEqual([UNCOVER]);
  });

  it("does not start again by itself when the turn ends before the first tile", () => {
    const rooms = openWithView(viewWithFog(["-1,0"]));
    selectInTribe(UNIT);
    pressButton("Scout");
    deliverView(rooms, viewWithFogButNoScouting({ turn: 2 }));
    expect(screen.queryByRole("region", { name: "Scouting" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Scout" })).toBeNull();
    deliverView(rooms, viewWithFog(["-1,0"]));
    selectInTribe(UNIT);
    expect(screen.queryByRole("region", { name: "Scouting" })).toBeNull();
  });

  it("keeps the keyboard on the tiles from step to step", () => {
    const rooms = openWithView(viewWithFog(["0,-1", "-1,0"]));
    selectInTribe(UNIT);
    const scout = screen.getByRole("button", { name: "Scout" });
    scout.focus();
    fireEvent.keyDown(scout, { key: "Enter" });
    fireEvent.click(scout);
    const [first] = screen.getAllByRole("button", { name: UNCOVER });
    expect(first?.matches(":focus")).toBe(true);
    pressButton("Map hex 0,-1");
    answerFirstAction(rooms, null);
    deliverView(rooms, underWay({ opened: ["1,0"], canEnter: ["1,0"] }));
    const move = screen.getByRole("button", { name: "Move: Meadows with grains" });
    expect(move.matches(":focus")).toBe(true);
  });
});
