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
import { pressButton } from "./testing/pressButton";
import { withTileChoices } from "./testing/withTileChoices";

const TILE_ACTIONS = "Choose a tile for";
const FOREST_UNIT = "Human on Hex 2, Forest";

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

function chooseTile(actionName: string, label: string, button: string): void {
  clickInList(TILE_ACTIONS, actionName);
  pressButton(label);
  pressButton(button);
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
  it("builds a settlement and rebuilds a lost level with the Human chosen on the map", () => {
    const rooms = openWithView(
      withTileChoices(viewWith({ lostSettlements: ["village"] }), {
        units: {
          "0,0": { buildHelpers: ["1,0"], rebuild: [{ level: "village", helpers: ["1,0"] }] },
        },
      }),
    );
    selectUnit(FOREST_UNIT);
    expect(buttonNames(TILE_ACTIONS)).toEqual(["Build a settlement", "Rebuild a village"]);
    chooseTile("Build a settlement", "Helper: Human in Meadows", "Build: Human in Meadows");
    selectUnit(FOREST_UNIT);
    chooseTile("Rebuild a village", "Helper: Human in Meadows", "Rebuild: Human in Meadows");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "build", at: "0,0", helper: "1,0" }),
      expect.objectContaining({ type: "rebuild", at: "0,0", helper: "1,0", level: "village" }),
    ]);
  });

  it("upgrades the tribe's own settlement with the Human chosen on the map", () => {
    const rooms = openWithView(
      withTileChoices(viewWith({ settlements: [{ level: "village", at: "0,0" }] }), {
        units: { "0,0": { upgradeHelpers: ["1,0"] } },
      }),
    );
    selectUnit(FOREST_UNIT);
    expect(buttonNames(TILE_ACTIONS)).toEqual(["Upgrade to a city"]);
    expect(hexBoardText()).toContain("SettlementYour village");
    chooseTile("Upgrade to a city", "Helper: Human in Meadows", "Upgrade: Human in Meadows");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "upgrade", at: "0,0", helper: "1,0" }),
    ]);
  });

  it("domesticates on the tile chosen, with a button for each kind that has one", () => {
    const rooms = openWithView(
      withTileChoices(viewWith({}, {}, ["0,0"]), {
        units: { "0,0": { domesticate: [{ kind: "grains", at: ["1,0"] }] } },
      }),
    );
    selectUnit(FOREST_UNIT);
    expect(buttonNames(TILE_ACTIONS)).toEqual(["Domesticate grains"]);
    chooseTile(
      "Domesticate grains",
      "Grains: Meadows with grains",
      "Domesticate: Meadows with grains",
    );
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "domesticate", kind: "grains", unit: "0,0", at: "1,0" }),
    ]);
  });

  it("attacks another tribe's settlement to take it or destroy it", () => {
    const view = viewWith({}, { settlements: [{ level: "settlement", at: "1,0" }] }, ["0,0"]);
    const rooms = openWithView(withTileChoices(view, { units: { "0,0": { attack: ["1,0"] } } }));
    selectUnit(FOREST_UNIT);
    expect(buttonNames(TILE_ACTIONS)).toEqual([
      "Attack and take the settlement",
      "Attack and destroy the settlement",
    ]);
    const label = "Attack here: Settlement in Meadows";
    chooseTile("Attack and take the settlement", label, "Take: Settlement in Meadows");
    selectUnit(FOREST_UNIT);
    chooseTile("Attack and destroy the settlement", label, "Destroy: Settlement in Meadows");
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
    const rooms = openWithView(withTileChoices(view, { units: { "0,0": { attack: ["1,0"] } } }));
    selectUnit(FOREST_UNIT);
    choosePlenty("Culture");
    clickInList("Unit actions", "Forage the land");
    selectUnit(FOREST_UNIT);
    choosePlenty("Health");
    chooseTile(
      "Attack and take the settlement",
      "Attack here: City in Meadows",
      "Take: City in Meadows",
    );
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
    expect(screen.queryByRole("combobox", { name: "Choice for Permanent Home" })).toBeNull();
    clickInList("Abilities", "Use Permanent Home");
    pressButton("Use this: Human and settlement in Meadows");
    pressButton("Use: Human and settlement in Meadows");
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
