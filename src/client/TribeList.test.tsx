import { fireEvent, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { SHOWN_IN_ENTRIES } from "./SHOWN_IN_ENTRIES";
import type { ShownInEntries } from "./ShownInEntries";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

const LINE_HEIGHT = 30;

function viewWithAnOrder(): PlayerView {
  const view = sampleView(1);
  const { units, ...tribe } = sampleTribe(1, ["0,0", "1,0"], {
    settlements: [{ at: "1,0", level: "city" }],
  });
  return {
    ...view,
    tribes: [
      { ...tribe, units: units.map((unit) => ({ ...unit, isTapped: unit.at === "0,0" })) },
      sampleTribe(2, []),
    ],
    own: {
      ...view.own,
      pieces: [
        { kind: "settlement", id: 7, level: "city", at: "1,0" },
        { kind: "unit", id: 2, unitKind: "Human", at: "1,0" },
        { kind: "unit", id: 1, unitKind: "Human", at: "0,0" },
      ],
    },
  };
}

function openList(view: PlayerView): HTMLElement {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return screen.getByRole("list", { name: "Your tribe" });
}

function placeEachEntryOnALineOfItsOwnUntil(fits: ShownInEntries | null): void {
  let nextLine = 0;
  vi.spyOn(HTMLLIElement.prototype, "getBoundingClientRect").mockImplementation(() => {
    const shown = screen.getByRole("list", { name: "Your tribe" }).getAttribute("data-shown");
    nextLine += LINE_HEIGHT;
    return new DOMRect(0, shown === fits ? 0 : nextLine, 0, 0);
  });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("the list of the player's tribe", () => {
  it("numbers the units and settlements in the player's own order", () => {
    const list = openList(viewWithAnOrder());
    const entries = within(list).getAllByRole("listitem");
    expect(entries.map(({ textContent }) => textContent)).toEqual([
      "1City in Meadows",
      "2Human in Meadows",
      "3Human in Forest",
    ]);
    const names = ["1, City in Meadows", "2, Human in Meadows", "3, Human in Forest, tapped"];
    for (const name of names) {
      expect(within(list).getByRole("button", { name })).toBeDefined();
    }
  });

  it("shows the full text of a tapped unit while it is pointed at", () => {
    const list = openList(viewWithAnOrder());
    const tapped = within(list).getByRole("button", { name: "3, Human in Forest, tapped" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.mouseEnter(tapped);
    expect(screen.getByRole("tooltip").textContent).toBe("Human in Forest, tapped");
    fireEvent.mouseLeave(tapped);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it.each(SHOWN_IN_ENTRIES)("shows no less than it must to stay on 2 lines: %s", (fits) => {
    placeEachEntryOnALineOfItsOwnUntil(fits);
    expect(openList(viewWithAnOrder()).getAttribute("data-shown")).toBe(fits);
  });

  it("shows icons when nothing keeps it on 2 lines, with the full name on pointing", () => {
    placeEachEntryOnALineOfItsOwnUntil(null);
    const list = openList(viewWithAnOrder());
    expect(list.getAttribute("data-shown")).toBe("icon");
    fireEvent.mouseEnter(within(list).getByRole("button", { name: "1, City in Meadows" }));
    expect(screen.getByRole("tooltip").textContent).toBe("City in Meadows");
  });
});
