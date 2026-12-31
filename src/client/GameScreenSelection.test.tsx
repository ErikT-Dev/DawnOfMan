import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { HexKey } from "../shared/HexKey";
import type { OwnPiece } from "../shared/OwnPiece";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { withTileChoices } from "./testing/withTileChoices";

const TILES = ["0,0", "1,0", "2,0", "3,0", "4,0", "5,0"] as const;
const [A, B, C, FREE, SETTLED, EMPTY] = TILES;

type ShownUnit = {
  readonly id: number;
  readonly at: HexKey;
  readonly canAct: boolean;
};

const READY: ReadonlyArray<ShownUnit> = [
  { id: 1, at: A, canAct: true },
  { id: 2, at: B, canAct: true },
  { id: 3, at: C, canAct: true },
];

function idle(...ids: ReadonlyArray<number>): ReadonlyArray<ShownUnit> {
  return READY.map((unit) => (ids.includes(unit.id) ? { ...unit, canAct: false } : unit));
}

function without(...ids: ReadonlyArray<number>): ReadonlyArray<ShownUnit> {
  return READY.filter(({ id }) => !ids.includes(id));
}

let shownVersions = 0;

function viewOf(units: ReadonlyArray<ShownUnit>, change: Partial<PlayerView> = {}): PlayerView {
  shownVersions += 1;
  const view = sampleView(shownVersions);
  const [forest] = view.hexes;
  const pieces: ReadonlyArray<OwnPiece> = [
    ...units.map(({ id, at }): OwnPiece => ({ kind: "unit", id, unitKind: "Human", at })),
    { kind: "settlement", id: 9, level: "village", at: SETTLED },
  ];
  const shown = withTileChoices(
    {
      ...view,
      hexes: TILES.flatMap((at) => (forest?.kind === "face_up" ? [{ ...forest, at }] : [])),
      tribes: [
        sampleTribe(
          1,
          units.map(({ at }) => at),
          { settlements: [{ at: SETTLED, level: "village" }] },
        ),
        sampleTribe(2, []),
      ],
      own: { ...view.own, pieces },
      ...change,
    },
    Object.fromEntries([["units", { [A]: { move: [FREE] } }]]),
  );
  const { actionChecks } = shown.own;
  const checks = actionChecks.units.map((check) => ({
    ...check,
    canAct: units.some(({ at, canAct }) => at === check.unit && canAct),
  }));
  return { ...shown, own: { ...shown.own, actionChecks: { ...actionChecks, units: checks } } };
}

function scoutingBy(unit: HexKey): PlayerView {
  const view = viewOf([{ id: 1, at: unit, canAct: false }, ...idle(2, 3).slice(1)]);
  const scouting = { unit, opened: [EMPTY], canUncover: [], canEnter: [EMPTY], cannotEnter: [] };
  return { ...view, own: { ...view.own, scouting } };
}

function openWithView(view = viewOf(READY)): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function selectOnMap(at: HexKey): void {
  pressButton(`Map hex ${at}`);
}

function selectedTiles(): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: "Map" }))
    .queryAllByRole("button", { pressed: true })
    .map((hex) => hex.textContent.replace("Map hex ", ""));
}

function openWithSelected(at: HexKey): FakeGameRooms {
  const rooms = openWithView();
  selectOnMap(at);
  return rooms;
}

function answerFirstAction(rooms: FakeGameRooms, type: "accepted" | "refused"): void {
  const actionId = v.parse(ACTION_ID_SCHEMA, "action-1");
  const answer = { protocolVersion: PROTOCOL_VERSION, actionId };
  act(() => {
    rooms.room.deliver(
      type === "accepted"
        ? { type, ...answer }
        : { type: "rejected", ...answer, reason: "cannot_pay" },
    );
  });
}

describe("the selection during a turn", () => {
  it("goes with a unit that moves, and stays with it while it can still act", () => {
    const rooms = openWithSelected(A);
    pressButton("Move here: Forest with mushrooms");
    expect(selectedTiles()).toEqual([A]);
    deliverView(rooms, viewOf([{ id: 1, at: FREE, canAct: true }, ...without(1)]));
    expect(selectedTiles()).toEqual([FREE]);
  });

  it("stays where it was when an action is refused", () => {
    const rooms = openWithSelected(A);
    pressButton("Forage the land");
    answerFirstAction(rooms, "refused");
    expect(selectedTiles()).toEqual([A]);
  });

  it.each([
    { selected: A, after: idle(1), next: B, when: "is tapped" },
    { selected: A, after: idle(1, 2), next: C, when: "is tapped and the one after it is too" },
    { selected: C, after: idle(3), next: A, when: "is the last of the line" },
    { selected: B, after: without(2), next: C, when: "is lost" },
    { selected: C, after: without(3), next: A, when: "is lost at the end of the line" },
    { selected: B, after: idle(1, 2, 3), next: B, when: "is tapped and no other can act" },
  ])("goes to $next when the unit on $selected $when", ({ selected, after, next }) => {
    const rooms = openWithSelected(selected);
    deliverView(rooms, viewOf(after));
    expect(selectedTiles()).toEqual([next]);
  });

  it("goes when the selected unit is lost and no other can act", () => {
    const rooms = openWithSelected(A);
    deliverView(rooms, viewOf(idle(2, 3).filter(({ id }) => id !== 1)));
    expect(selectedTiles()).toEqual([]);
  });

  it("follows the player's own order of the tribe", () => {
    const rooms = openWithSelected(A);
    const [first, second, third] = idle(1);
    if (first === undefined || second === undefined || third === undefined) {
      throw new Error("the tribe has 3 units");
    }
    deliverView(rooms, viewOf([third, first, second]));
    expect(selectedTiles()).toEqual([B]);
  });

  it("stays when another unit is tapped, and on a tapped unit the player selected", () => {
    const rooms = openWithSelected(A);
    deliverView(rooms, viewOf(idle(2)));
    expect(selectedTiles()).toEqual([A]);
    selectOnMap(B);
    deliverView(rooms, viewOf(idle(2)));
    expect(selectedTiles()).toEqual([B]);
  });

  it.each([SETTLED, EMPTY])("stays on the tile %s, where no unit stands", (at) => {
    const rooms = openWithSelected(at);
    deliverView(rooms, viewOf(idle(1)));
    expect(selectedTiles()).toEqual([at]);
  });

  it("stays with a scouting unit until the scouting is over, and then goes with it", () => {
    const rooms = openWithSelected(A);
    deliverView(rooms, scoutingBy(A));
    expect(selectedTiles()).toEqual([A]);
    deliverView(rooms, viewOf([{ id: 1, at: EMPTY, canAct: true }, ...without(1)]));
    expect(selectedTiles()).toEqual([EMPTY]);
    deliverView(rooms, scoutingBy(EMPTY));
    deliverView(rooms, viewOf([{ id: 1, at: EMPTY, canAct: false }, ...without(1)]));
    expect(selectedTiles()).toEqual([B]);
  });

  it("is on the scouting unit after the page was opened during the scouting", () => {
    const rooms = openWithView(scoutingBy(EMPTY));
    deliverView(rooms, viewOf([{ id: 1, at: EMPTY, canAct: false }, ...without(1)]));
    expect(selectedTiles()).toEqual([B]);
  });

  it("waits for a choice the game asks for", () => {
    const rooms = openWithSelected(A);
    const waitingChoice = { kind: "make_room", by: 1, resource: "Idea" } as const;
    deliverView(rooms, viewOf(idle(1, 2, 3), { waitingChoice }));
    expect(selectedTiles()).toEqual([A]);
    deliverView(rooms, viewOf(idle(1)));
    expect(selectedTiles()).toEqual([B]);
  });

  it("ends with the turn, also when the next view is of a later turn of the player", () => {
    const rooms = openWithSelected(A);
    deliverView(rooms, viewOf(idle(1, 2, 3), { turn: 2 }));
    expect(selectedTiles()).toEqual([]);
    deliverView(rooms, viewOf(READY));
    selectOnMap(A);
    deliverView(rooms, viewOf(READY, { round: 2 }));
    expect(selectedTiles()).toEqual([]);
  });

  it("follows a unit that the server moves onto a tile selected before its answer", () => {
    const rooms = openWithSelected(A);
    pressButton("Move here: Forest with mushrooms");
    selectOnMap(EMPTY);
    deliverView(rooms, viewOf([{ id: 1, at: EMPTY, canAct: true }, ...without(1)]));
    deliverView(rooms, viewOf([{ id: 1, at: FREE, canAct: true }, ...without(1)]));
    expect(selectedTiles()).toEqual([FREE]);
  });
});

describe("double clicks and held keys while the selection stays", () => {
  it("keeps the unit selected after the second click of a double click on the tile it moved to", () => {
    const rooms = openWithSelected(A);
    const tile = screen.getByRole("button", { name: `Map hex ${FREE}` });
    fireEvent.click(tile, { detail: 1 });
    deliverView(rooms, viewOf([{ id: 1, at: FREE, canAct: true }, ...without(1)]));
    fireEvent.click(tile, { detail: 2 });
    expect(selectedTiles()).toEqual([FREE]);
    fireEvent.click(tile, { detail: 1 });
    expect(selectedTiles()).toEqual([]);
  });

  it("takes no action for the next unit with the second click of a double click or a held key", () => {
    const rooms = openWithSelected(A);
    const forage = screen.getByRole("button", { name: "Forage the land" });
    fireEvent.click(forage, { detail: 1 });
    answerFirstAction(rooms, "accepted");
    deliverView(rooms, viewOf(idle(1)));
    expect(selectedTiles()).toEqual([B]);
    fireEvent.click(screen.getByRole("button", { name: "Forage the land" }), { detail: 2 });
    expect(rooms.room.sentMessages()).toEqual([expect.objectContaining({ type: "forage", at: A })]);
    expect(fireEvent.keyDown(forage, { key: "Enter", repeat: true })).toBe(false);
    expect(fireEvent.keyDown(forage, { key: "Enter" })).toBe(true);
  });

  it("offers a unit its choices anew after each action", () => {
    const rooms = openWithSelected(A);
    const group = "Give up when foraging fills the pool";
    function culture(): HTMLElement {
      return within(screen.getByRole("group", { name: group })).getByRole("button", {
        name: "Culture",
      });
    }
    fireEvent.click(culture());
    expect(culture().getAttribute("aria-pressed")).toBe("true");
    deliverView(rooms, viewOf(READY));
    expect(culture().getAttribute("aria-pressed")).toBe("false");
  });
});
