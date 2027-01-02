import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { idleUnits } from "./testing/idleUnits";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { READY_UNITS } from "./testing/READY_UNITS";
import { selectedTiles } from "./testing/selectedTiles";
import { selectOnMap } from "./testing/selectOnMap";
import type { ShownUnit } from "./testing/ShownUnit";
import { viewOfUnits } from "./testing/viewOfUnits";
import { whyNotOf } from "./testing/whyNotOf";
import { withActionsRefused } from "./testing/withActionsRefused";
import type { UnitView } from "../shared/UnitView";

const [A, B, C, FREE, SETTLED] = ["0,0", "1,0", "2,0", "3,0", "4,0"] as const;

type Shown = {
  readonly units?: ReadonlyArray<ShownUnit>;
  readonly changed?: Readonly<Partial<Record<string, Partial<UnitView>>>>;
  readonly takenBackCount?: number;
};

function viewWith({ units = READY_UNITS, changed = {}, takenBackCount = 0 }: Shown): PlayerView {
  const view = viewOfUnits(units, { takenBackCount });
  return {
    ...view,
    tribes: view.tribes.map((tribe) =>
      tribe.seat === view.seat
        ? { ...tribe, units: tribe.units.map((unit) => ({ ...unit, ...changed[unit.at] })) }
        : tribe,
    ),
  };
}

function withVillageOn(view: PlayerView, at: HexKey): PlayerView {
  return {
    ...view,
    tribes: view.tribes.map((tribe) =>
      tribe.seat === view.seat
        ? { ...tribe, settlements: [...tribe.settlements, { at, level: "village" }] }
        : tribe,
    ),
  };
}

function openWith(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

describe("the Undo button", () => {
  it("stands between Traditions and End turn and sends one Undo for each press", () => {
    const rooms = openWith(viewWith({}));
    const names = screen.getAllByRole("button").map(({ textContent }) => textContent);
    const place = names.indexOf("Undo");
    expect(names.slice(place - 1, place + 2)).toEqual(["Traditions", "Undo", "End turn"]);
    pressButton("Undo");
    expect(rooms.room.sentMessages()).toEqual([expect.objectContaining({ type: "undo" })]);
  });

  it("waits for the answer to the press before", () => {
    const rooms = openWith(viewWith({}));
    pressButton("Undo");
    pressButton("Undo");
    expect(rooms.room.sentMessages()).toHaveLength(1);
  });

  it.each([
    {
      reason: "nothing_to_undo",
      text: "You have done nothing this turn that can be taken back.",
    },
    { reason: "undo_revealed", text: "Your last action revealed something new, so it stays." },
    {
      reason: "undo_other_player",
      text: "Your last action involved another player, or a player has left since, so it stays.",
    },
    { reason: "not_your_turn", text: "It is not your turn." },
  ] as const)("is greyed out and says why: $reason", ({ reason, text }) => {
    const rooms = openWith(withActionsRefused(viewWith({}), reason));
    expect(whyNotOf("Undo")).toBe(text);
    pressButton("Undo");
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("is not there after the match", () => {
    openWith({ ...viewWith({}), winners: [1] });
    expect(screen.queryByRole("button", { name: "Undo" })).toBeNull();
  });
});

describe("the selection after an Undo", () => {
  it("is on the unit that is no longer tapped", () => {
    const rooms = openWith(viewWith({}));
    selectOnMap(A);
    deliverView(rooms, viewWith({ units: idleUnits(1), changed: { [A]: { isTapped: true } } }));
    expect(selectedTiles()).toEqual([B]);
    deliverView(rooms, viewWith({ takenBackCount: 1 }));
    expect(selectedTiles()).toEqual([A]);
  });

  it("is on the unit that is back where it came from at no cost, also when a tile was selected", () => {
    const moved = [{ id: 2, at: FREE, canAct: true }, ...READY_UNITS.filter(({ id }) => id !== 2)];
    const rooms = openWith(viewWith({ units: moved }));
    selectOnMap(SETTLED);
    deliverView(rooms, viewWith({ takenBackCount: 1 }));
    expect(selectedTiles()).toEqual([B]);
  });

  it("is on the unit that is no longer trained", () => {
    const rooms = openWith(viewWith({ changed: { [C]: { kind: "Warrior" } } }));
    deliverView(rooms, viewWith({ takenBackCount: 1 }));
    expect(selectedTiles()).toEqual([C]);
  });

  it("is on the unit that built, not on its helper", () => {
    const tapped = { [A]: { isTapped: true }, [B]: { isTapped: true } };
    const built = viewWith({ units: idleUnits(1, 2), changed: tapped });
    const rooms = openWith(withVillageOn(built, B));
    deliverView(rooms, viewWith({ takenBackCount: 1 }));
    expect(selectedTiles()).toEqual([B]);
  });

  it.each([B, SETTLED])("stays on %s when no unit had acted", (at) => {
    const rooms = openWith(viewWith({}));
    selectOnMap(at);
    deliverView(rooms, viewWith({ units: idleUnits(2), takenBackCount: 1 }));
    expect(selectedTiles()).toEqual([at]);
    deliverView(rooms, viewWith({ units: idleUnits(2), takenBackCount: 1 }));
    expect(selectedTiles()).toEqual([at]);
  });

  it("goes on when the selected unit itself is taken back", () => {
    const created = [...READY_UNITS, { id: 4, at: FREE, canAct: false }];
    const rooms = openWith(viewWith({ units: created }));
    selectOnMap(FREE);
    deliverView(rooms, viewWith({ takenBackCount: 1 }));
    expect(selectedTiles()).toEqual([A]);
  });
});
