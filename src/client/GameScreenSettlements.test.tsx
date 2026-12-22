import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { HexView } from "../shared/HexView";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { EVENT_SPOT_TEXTS } from "./EVENT_SPOT_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

const FOREST_UNIT = "Human on Hex 2, Forest";
const MEADOWS_UNIT = "Human on Hex 12, Meadows";

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function viewWith(
  own: Partial<TribeView>,
  other: Partial<TribeView> = {},
  ownUnits: ReadonlyArray<"0,0" | "1,0"> = ["0,0", "1,0"],
): PlayerView {
  return {
    ...sampleView(1),
    tribes: [sampleTribe(1, ownUnits, own), sampleTribe(2, [], other)],
  };
}

function withHexes(view: PlayerView, change: (hex: HexView) => HexView): PlayerView {
  return { ...view, hexes: view.hexes.map(change) };
}

function withDomesticationRange(view: PlayerView, domesticationRange: number): PlayerView {
  return { ...view, own: { ...view.own, domesticationRange } };
}

function buttonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .getAllByRole("button")
    .map((button) => button.textContent);
}

function selectUnit(name: string): void {
  fireEvent.click(
    within(screen.getByRole("list", { name: "Your units" })).getByRole("button", { name }),
  );
}

function clickInList(listName: string, buttonName: string): void {
  fireEvent.click(
    within(screen.getByRole("list", { name: listName })).getByRole("button", { name: buttonName }),
  );
}

function choosePlenty(choice: string): void {
  fireEvent.change(screen.getByRole("combobox", { name: "Plenty's choice" }), {
    target: { value: choice },
  });
}

function hexBoardText(): string {
  return screen.getByLabelText("Hex board").textContent;
}

describe("GameScreen settlements, domestication and events", () => {
  it("builds a settlement and rebuilds a lost level with the Human on a neighbouring hex", () => {
    const rooms = openWithView(viewWith({ lostSettlements: ["village"] }));
    selectUnit(FOREST_UNIT);
    expect(buttonNames("Settlement")).toEqual(["Build a settlement", "Rebuild a village"]);
    expect(screen.getByRole("combobox", { name: "Second Human" }).textContent).toBe(
      "Human on Hex 12, Meadows",
    );
    clickInList("Settlement", "Build a settlement");
    selectUnit(FOREST_UNIT);
    clickInList("Settlement", "Rebuild a village");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "build", at: "0,0", helper: "1,0" }),
      expect.objectContaining({ type: "rebuild", at: "0,0", helper: "1,0", level: "village" }),
    ]);
  });

  it("upgrades the tribe's own settlement and offers nothing to build on a city or another tribe's settlement", () => {
    const rooms = openWithView(viewWith({ settlements: [{ level: "village", at: "0,0" }] }));
    selectUnit(FOREST_UNIT);
    expect(buttonNames("Settlement")).toEqual(["Upgrade to a city"]);
    expect(hexBoardText()).toContain("SettlementYour village");
    clickInList("Settlement", "Upgrade to a city");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "upgrade", at: "0,0", helper: "1,0" }),
    ]);
    deliverView(rooms, viewWith({ settlements: [{ level: "city", at: "0,0" }] }));
    selectUnit(MEADOWS_UNIT);
    expect(screen.getByRole("list", { name: "Settlement" })).toBeDefined();
    selectUnit(FOREST_UNIT);
    expect(screen.queryByRole("list", { name: "Settlement" })).toBeNull();
  });

  it("offers no settlement controls to a Human without another Human next to it", () => {
    openWithView(viewWith({}, {}, ["0,0"]));
    selectUnit(FOREST_UNIT);
    expect(screen.queryByRole("list", { name: "Settlement" })).toBeNull();
  });

  it("offers no domestication before the tribe has unlocked it", () => {
    openWithView(viewWith({}, {}, ["0,0"]));
    selectUnit(FOREST_UNIT);
    expect(screen.queryByRole("list", { name: "Domesticate" })).toBeNull();
  });

  it("domesticates on a neighbouring hex of the kind's type within the tribe's domestication range, once for each kind", () => {
    const rooms = openWithView(
      withDomesticationRange(viewWith({ unlocked: ["domestication"] }, {}, ["0,0"]), 1),
    );
    selectUnit(FOREST_UNIT);
    expect(buttonNames("Domesticate")).toEqual(["Domesticate grains on Hex 12, Meadows"]);
    clickInList("Domesticate", "Domesticate grains on Hex 12, Meadows");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "domesticate", kind: "grains", unit: "0,0", at: "1,0" }),
    ]);
    deliverView(
      rooms,
      withDomesticationRange(
        viewWith(
          { unlocked: ["domestication"], domesticated: [{ kind: "grains", at: "1,0" }] },
          {},
          ["0,0"],
        ),
        1,
      ),
    );
    selectUnit(FOREST_UNIT);
    expect(screen.queryByRole("list", { name: "Domesticate" })).toBeNull();
  });

  it("offers no domestication on a neighbouring hex to a tribe without a domestication range", () => {
    openWithView(viewWith({ unlocked: ["domestication"] }, {}, ["0,0"]));
    selectUnit(FOREST_UNIT);
    expect(screen.queryByRole("list", { name: "Domesticate" })).toBeNull();
  });

  it("offers domestication on the Human's own hex of the kind's type without a domestication range", () => {
    openWithView(viewWith({ unlocked: ["domestication"] }, {}, ["1,0"]));
    selectUnit(MEADOWS_UNIT);
    expect(buttonNames("Domesticate")).toEqual(["Domesticate grains on Hex 12, Meadows"]);
  });

  it("attacks another tribe's settlement to take it or destroy it", () => {
    const rooms = openWithView(
      viewWith({}, { settlements: [{ level: "settlement", at: "1,0" }] }, ["0,0"]),
    );
    selectUnit(FOREST_UNIT);
    expect(buttonNames("Attack")).toEqual([
      "Attack Hex 12, Meadows and take the settlement",
      "Attack Hex 12, Meadows and destroy the settlement",
    ]);
    clickInList("Attack", "Attack Hex 12, Meadows and take the settlement");
    selectUnit(FOREST_UNIT);
    clickInList("Attack", "Attack Hex 12, Meadows and destroy the settlement");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "attack", from: "0,0", to: "1,0", settlement: "take" }),
      expect.objectContaining({ type: "attack", from: "0,0", to: "1,0", settlement: "destroy" }),
    ]);
  });

  it("sends Plenty's choice with a forage or attack on a hex that needs it, and only there", () => {
    const view = withHexes(
      viewWith({}, { units: [], settlements: [{ level: "city", at: "1,0" }] }, ["0,0"]),
      (hex) =>
        hex.kind === "face_up" ? { ...hex, eventSpots: ["Plenty"], needsPlentyChoice: true } : hex,
    );
    const rooms = openWithView(view);
    selectUnit(FOREST_UNIT);
    choosePlenty("Culture");
    clickInList("Unit actions", "Forage the land");
    selectUnit(FOREST_UNIT);
    choosePlenty("Health");
    clickInList("Attack", "Attack Hex 12, Meadows and take the settlement");
    const [forage, attack] = rooms.room.sentMessages();
    expect(forage).toEqual(expect.objectContaining({ type: "forage", choice: "Culture" }));
    expect(attack).toEqual(expect.objectContaining({ type: "attack", choice: "Health" }));
    deliverView(rooms, viewWith({}, {}, ["0,0"]));
    selectUnit(FOREST_UNIT);
    expect(screen.queryByRole("combobox", { name: "Plenty's choice" })).toBeNull();
    clickInList("Unit actions", "Forage the land");
    expect(rooms.room.sentMessages().at(-1)).not.toHaveProperty("choice");
  });

  it("shows each event spot's effect and the settlement on the selected hex", () => {
    const view = withHexes(
      viewWith({}, { settlements: [{ level: "city", at: "0,0" }] }, ["0,0"]),
      (hex) =>
        hex.kind === "face_up" && hex.at === "0,0"
          ? { ...hex, eventSpots: ["Inhospitable", "Easy going"] }
          : hex,
    );
    openWithView(view);
    selectUnit(FOREST_UNIT);
    expect(hexBoardText()).toContain(
      `SettlementBob's cityEvent${EVENT_SPOT_TEXTS.Inhospitable}Event${EVENT_SPOT_TEXTS["Easy going"]}`,
    );
  });

  it("uses Permanent Home on a settlement hex the player chooses", () => {
    const rooms = openWithView(
      viewWith({
        settlements: [
          { level: "village", at: "0,0" },
          { level: "settlement", at: "1,0" },
        ],
        abilities: [
          {
            kind: "settlement_hex",
            tech: "Permanent Home",
            text: "Ability: turn settlement hex into Birth this turn",
            usesLeft: 1,
          },
        ],
      }),
    );
    fireEvent.change(screen.getByRole("combobox", { name: "Choice for Permanent Home" }), {
      target: { value: "1,0" },
    });
    clickInList("Abilities", "Use Permanent Home");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "use_ability", tech: "Permanent Home", at: "1,0" }),
    ]);
  });

  it("shows the tribe's settlements, lost settlements and domestications on its board", () => {
    openWithView(
      viewWith({
        settlements: [{ level: "village", at: "1,0" }],
        lostSettlements: ["settlement"],
        domesticated: [{ kind: "animals", at: "2,0" }],
      }),
    );
    const board = screen.getByRole("region", { name: "Your board" });
    expect(within(board).getByRole("list", { name: "Settlements" }).textContent).toBe(
      "village on Hex 12, Meadows",
    );
    expect(within(board).getByRole("list", { name: "Lost settlements" }).textContent).toBe(
      "settlement",
    );
    expect(within(board).getByRole("list", { name: "Domesticated" }).textContent).toBe("animals");
  });
});
