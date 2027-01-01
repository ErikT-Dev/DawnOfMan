import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { afterEach, describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

const ENTRY_WIDTH = 100;
const LINE_HEIGHT = 30;
const ENTRIES_PER_LINE = 2;
const AT_FIRST = ["1, Human in Forest", "2, Human in Meadows", "3, City in Meadows"];
const CITY_FIRST = ["1, City in Meadows", "2, Human in Forest", "3, Human in Meadows"];
const CITY = "City in Meadows";

function viewInOrder(stateVersion: number, order: ReadonlyArray<number>): PlayerView {
  const view = sampleView(stateVersion);
  const pieces: PlayerView["own"]["pieces"] = [
    { kind: "unit", id: 1, unitKind: "Human", at: "0,0" },
    { kind: "unit", id: 2, unitKind: "Human", at: "1,0" },
    { kind: "settlement", id: 7, level: "city", at: "1,0" },
  ];
  return {
    ...view,
    tribes: [
      sampleTribe(1, ["0,0", "1,0"], { settlements: [{ at: "1,0", level: "city" }] }),
      sampleTribe(2, []),
    ],
    own: {
      ...view.own,
      pieces: order.flatMap((id) => pieces.filter((piece) => piece.id === id)),
    },
  };
}

function placeTwoEntriesOnEachLine(): void {
  vi.spyOn(HTMLLIElement.prototype, "getBoundingClientRect").mockImplementation(function boxOf(
    this: HTMLElement,
  ) {
    const index = within(tribe()).getAllByRole("listitem").indexOf(this);
    const line = Math.floor(index / ENTRIES_PER_LINE);
    const left = (index % ENTRIES_PER_LINE) * ENTRY_WIDTH;
    return new DOMRect(left, line * LINE_HEIGHT, ENTRY_WIDTH, LINE_HEIGHT);
  });
}

function openTribe(): FakeGameRooms {
  placeTwoEntriesOnEachLine();
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, viewInOrder(1, [1, 2, 7]));
  return rooms;
}

function tribe(): HTMLElement {
  return screen.getByRole("list", { name: "Your tribe" });
}

function entry(text: string): HTMLElement {
  return within(tribe()).getByRole("button", { name: (name) => name.endsWith(`, ${text}`) });
}

function shownOrder(): ReadonlyArray<string | null> {
  return within(tribe())
    .getAllByRole("button")
    .map((button) => button.getAttribute("aria-label"));
}

function sentOrders(
  rooms: FakeGameRooms,
): ReadonlyArray<{ readonly type: string; readonly order: ReadonlyArray<number> | undefined }> {
  return rooms.room.sentMessages().map((message) => {
    const { type, order } = v.parse(
      v.looseObject({ type: v.string(), order: v.optional(v.array(v.number())) }),
      message,
    );
    return { type, order };
  });
}

function answer(rooms: FakeGameRooms, type: "accepted" | "refused"): void {
  const actionId = v.parse(ACTION_ID_SCHEMA, "action-1");
  const shared = { protocolVersion: PROTOCOL_VERSION, actionId };
  act(() => {
    rooms.room.deliver(
      type === "accepted"
        ? { type: "accepted", ...shared }
        : { type: "rejected", ...shared, reason: "stale_state" },
    );
  });
}

function dragTo(text: string, clientX: number, clientY: number): void {
  fireEvent.pointerDown(entry(text), { button: 0, clientX: 50, clientY: 45 });
  fireEvent.pointerMove(window, { clientX, clientY });
}

function release(text: string, clientX: number, clientY: number): void {
  fireEvent.pointerUp(window, { clientX, clientY });
  fireEvent.click(entry(text), { detail: 1 });
}

function pressShiftAnd(text: string, key: string): void {
  fireEvent.keyDown(entry(text), { key, shiftKey: true });
}

function isWaiting(text: string): boolean {
  return entry(text).getAttribute("data-waiting") === "true";
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("the order of the player's tribe", () => {
  it("shows where a dragged entry lands with the new numbers and sends the order once", () => {
    const rooms = openTribe();
    dragTo(CITY, 10, 15);
    expect(shownOrder()).toEqual(CITY_FIRST);
    expect(sentOrders(rooms)).toEqual([]);
    release(CITY, 10, 15);
    expect(shownOrder()).toEqual(CITY_FIRST);
    expect(sentOrders(rooms)).toEqual([{ type: "change_order", order: [7, 1, 2] }]);
    expect(isWaiting(CITY)).toBe(true);
  });

  it("puts an entry where it is let go, also without a move seen before", () => {
    const rooms = openTribe();
    fireEvent.pointerDown(entry("Human in Forest"), { button: 0, clientX: 20, clientY: 15 });
    release("Human in Forest", 190, 45);
    expect(sentOrders(rooms)).toEqual([{ type: "change_order", order: [2, 7, 1] }]);
  });

  it("selects nothing with a drag and drags nothing with a click", () => {
    const rooms = openTribe();
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    expect(entry(CITY).getAttribute("aria-pressed")).toBe("false");
    fireEvent.pointerDown(entry("Human in Meadows"), { button: 0, clientX: 120, clientY: 15 });
    fireEvent.pointerMove(window, { clientX: 122, clientY: 15 });
    release("Human in Meadows", 122, 15);
    expect(entry("Human in Meadows").getAttribute("aria-pressed")).toBe("true");
    expect(sentOrders(rooms)).toHaveLength(1);
  });

  it("selects by keyboard right after a drag", () => {
    openTribe();
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    fireEvent.click(entry(CITY), { detail: 0 });
    expect(entry(CITY).getAttribute("aria-pressed")).toBe("true");
  });

  it("keeps the selection when the order changes", () => {
    openTribe();
    expect(entry("Human in Forest").getAttribute("aria-pressed")).toBe("true");
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    expect(entry("Human in Forest").getAttribute("aria-pressed")).toBe("true");
  });

  it("sends nothing when a drag ends where it began", () => {
    const rooms = openTribe();
    dragTo(CITY, 10, 15);
    fireEvent.pointerMove(window, { clientX: 60, clientY: 45 });
    release(CITY, 60, 45);
    expect(shownOrder()).toEqual(AT_FIRST);
    expect(sentOrders(rooms)).toEqual([]);
    expect(isWaiting(CITY)).toBe(false);
  });

  it("puts the entry back when Escape is pressed during a drag", () => {
    const rooms = openTribe();
    dragTo(CITY, 10, 15);
    fireEvent.keyDown(document.body, { key: "Escape" });
    release(CITY, 10, 15);
    expect(shownOrder()).toEqual(AT_FIRST);
    expect(sentOrders(rooms)).toEqual([]);
  });

  it("goes back and says why when the server refuses the order", () => {
    const rooms = openTribe();
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    answer(rooms, "refused");
    expect(shownOrder()).toEqual(AT_FIRST);
    expect(isWaiting(CITY)).toBe(false);
    expect(screen.getByRole("alert")).toBeDefined();
  });

  it("does not jump back between the server's answer and the view with the new order", () => {
    const rooms = openTribe();
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    answer(rooms, "accepted");
    expect(shownOrder()).toEqual(CITY_FIRST);
    deliverView(rooms, viewInOrder(2, [7, 1, 2]));
    expect(shownOrder()).toEqual(CITY_FIRST);
    expect(isWaiting(CITY)).toBe(false);
  });

  it("moves an entry with Shift and the arrow keys, says its place and sends it once", () => {
    const rooms = openTribe();
    entry(CITY).focus();
    pressShiftAnd(CITY, "ArrowLeft");
    expect(screen.getByText("City is now 2 of 3.")).toBeDefined();
    pressShiftAnd(CITY, "ArrowLeft");
    pressShiftAnd(CITY, "ArrowLeft");
    expect(shownOrder()).toEqual(CITY_FIRST);
    expect(screen.getByText("City is now 1 of 3.")).toBeDefined();
    expect(entry(CITY).matches(":focus")).toBe(true);
    expect(sentOrders(rooms)).toEqual([]);
    fireEvent.keyUp(entry(CITY), { key: "Shift" });
    expect(sentOrders(rooms)).toEqual([{ type: "change_order", order: [7, 1, 2] }]);
  });

  it("sends a change made while another action waits only after the view that answers it", () => {
    const rooms = openTribe();
    fireEvent.click(screen.getByRole("button", { name: "End turn" }));
    expect(sentOrders(rooms)).toHaveLength(1);
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    expect(shownOrder()).toEqual(CITY_FIRST);
    expect(isWaiting(CITY)).toBe(true);
    expect(sentOrders(rooms)).toHaveLength(1);
    answer(rooms, "accepted");
    expect(sentOrders(rooms)).toHaveLength(1);
    deliverView(rooms, viewInOrder(2, [1, 2, 7]));
    expect(sentOrders(rooms).at(-1)).toEqual({ type: "change_order", order: [7, 1, 2] });
    expect(sentOrders(rooms)).toHaveLength(2);
  });

  it("sends a change after an action refused as stale only once the latest view is there", () => {
    const rooms = openTribe();
    fireEvent.click(screen.getByRole("button", { name: "End turn" }));
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    answer(rooms, "refused");
    expect(sentOrders(rooms).filter(({ type }) => type === "change_order")).toEqual([]);
    deliverView(rooms, viewInOrder(2, [1, 2, 7]));
    expect(sentOrders(rooms).at(-1)).toEqual({ type: "change_order", order: [7, 1, 2] });
  });

  it("sends a change once when an action is answered again after a lost connection", () => {
    const rooms = openTribe();
    fireEvent.click(screen.getByRole("button", { name: "End turn" }));
    deliverView(rooms, viewInOrder(2, [1, 2, 7]));
    answer(rooms, "accepted");
    dragTo(CITY, 10, 15);
    release(CITY, 10, 15);
    expect(sentOrders(rooms).at(-1)).toEqual({ type: "change_order", order: [7, 1, 2] });
  });

  it("sends a second change only after the server has answered the first", () => {
    const rooms = openTribe();
    pressShiftAnd(CITY, "ArrowLeft");
    fireEvent.keyUp(entry(CITY), { key: "Shift" });
    pressShiftAnd(CITY, "ArrowLeft");
    fireEvent.keyUp(entry(CITY), { key: "Shift" });
    expect(shownOrder()).toEqual(CITY_FIRST);
    expect(sentOrders(rooms)).toHaveLength(1);
    answer(rooms, "accepted");
    expect(sentOrders(rooms)).toHaveLength(1);
    deliverView(rooms, viewInOrder(2, [1, 7, 2]));
    expect(sentOrders(rooms).at(-1)).toEqual({ type: "change_order", order: [7, 1, 2] });
    expect(sentOrders(rooms)).toHaveLength(2);
  });
});
