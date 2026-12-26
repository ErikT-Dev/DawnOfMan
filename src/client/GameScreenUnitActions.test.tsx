import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { tileButtonNames } from "./testing/tileButtonNames";
import { withTileChoices } from "./testing/withTileChoices";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

function faceUpHex(at: HexKey, hex: number, land: FaceUpHexView["land"]): FaceUpHexView {
  return {
    kind: "face_up",
    at,
    hex,
    land,
    forage: "Skill",
    extra: "Herds",
    effect: { Skill: 2, Health: -1 },
    exhaustedBy: null,
    isRecovered: false,
    eventSpots: [],
    needsPlentyChoice: false,
  };
}

function widerView(): PlayerView {
  const view = sampleView(1);
  return {
    ...view,
    hexes: [...view.hexes, faceUpHex("1,-1", 5, "Forest"), faceUpHex("0,1", 7, "Meadows")],
  };
}

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function buttonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .getAllByRole("button")
    .map((button) => button.textContent);
}

function clickInList(listName: string, buttonName: string): void {
  fireEvent.click(
    within(screen.getByRole("list", { name: listName })).getByRole("button", { name: buttonName }),
  );
}

function selectUnitOnForest(): void {
  clickInList("Your units", "Human on Hex 2, Forest");
}

describe("GameScreen unit actions", () => {
  it("shows the selected unit's hex with its food or extra type, forage type and what foraging gives the player", () => {
    const view = widerView();
    openWithView({ ...view, tribes: [sampleTribe(1, ["0,0", "1,-1"]), sampleTribe(2, [])] });
    expect(screen.queryByRole("region", { name: "Hex 2, Forest" })).toBeNull();
    selectUnitOnForest();
    const hex = screen.getByRole("region", { name: "Hex 2, Forest" });
    expect(within(hex).getByLabelText("Hex board").textContent).toBe(
      "Food or extra typeMushroomsForage typeFoodForaging gives+3 FoodExhaustionNone",
    );
    clickInList("Your units", "Human on Hex 5, Forest");
    const other = screen.getByRole("region", { name: "Hex 5, Forest" });
    expect(within(other).getByLabelText("Hex board").textContent).toBe(
      "Food or extra typeHerdsForage typeSkillForaging gives-1 Health, +2 SkillExhaustionNone",
    );
  });

  it("forages, hunts and trains with the selected unit, giving up a chosen resource to forage", () => {
    const rooms = openWithView(sampleView(1));
    selectUnitOnForest();
    expect(buttonNames("Unit actions")).toEqual([
      "Forage the land",
      "Hunt on this hex",
      "Train the unit",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Forage the land" }));
    expect(screen.getByRole("status").textContent).toBe("Foraging the hex.");
    selectUnitOnForest();
    const giveUp = screen.getByRole("combobox", { name: "Give up when foraging fills the pool" });
    fireEvent.change(giveUp, { target: { value: "Culture" } });
    fireEvent.click(screen.getByRole("button", { name: "Forage the land" }));
    selectUnitOnForest();
    fireEvent.click(screen.getByRole("button", { name: "Hunt on this hex" }));
    selectUnitOnForest();
    fireEvent.click(screen.getByRole("button", { name: "Train the unit" }));
    const [forage, forageMakingRoom, hunt, train] = rooms.room.sentMessages();
    expect(forage).toEqual(expect.objectContaining({ type: "forage", at: "0,0" }));
    expect(forage).not.toHaveProperty("makeRoom");
    expect(forageMakingRoom).toEqual(
      expect.objectContaining({ type: "forage", at: "0,0", makeRoom: "Culture" }),
    );
    expect(hunt).toEqual(expect.objectContaining({ type: "hunt", at: "0,0" }));
    expect(train).toEqual(expect.objectContaining({ type: "train", at: "0,0" }));
  });

  it("exhausts a hex without a counter and recovers one with a counter, showing both marks", () => {
    const view = widerView();
    const marked: PlayerView = {
      ...view,
      hexes: view.hexes.map((hex) => {
        if (hex.kind !== "face_up") {
          return hex;
        }
        if (hex.at === "1,-1") {
          return { ...hex, exhaustedBy: 2 };
        }
        return hex.at === "1,0" ? { ...hex, isRecovered: true } : hex;
      }),
      tribes: [sampleTribe(1, ["0,0", "1,-1", "1,0"]), sampleTribe(2, [])],
    };
    const rooms = openWithView(
      withTileChoices(marked, { exhaust: ["0,0", "0,1"], recover: ["1,-1"] }),
    );
    selectUnitOnForest();
    clickInList("Choose a tile for", "Exhaust a tile");
    expect(tileButtonNames()).toEqual([
      "Exhaust this: Human in Forest",
      "Exhaust this: Meadows with herds",
    ]);
    pressButton("Exhaust this: Meadows with herds");
    pressButton("Exhaust: Meadows with herds");
    expect(screen.getByRole("status").textContent).toBe("Exhausting the hex.");
    selectUnitOnForest();
    clickInList("Choose a tile for", "Recover a tile");
    pressButton("Recover this: Human in Forest");
    pressButton("Recover: Human in Forest");
    expect(screen.getByRole("status").textContent).toContain("Recovering the hex.");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "exhaust", at: "0,1" }),
      expect.objectContaining({ type: "recover", at: "1,-1" }),
    ]);
    clickInList("Your units", "Human on Hex 5, Forest");
    expect(
      within(screen.getByRole("region", { name: "Hex 5, Forest" })).getByLabelText("Hex board")
        .textContent,
    ).toContain("ExhaustionBob's counter");
    clickInList("Your units", "Human on Hex 12, Meadows");
    expect(
      within(screen.getByRole("region", { name: "Hex 12, Meadows" })).getByLabelText("Hex board")
        .textContent,
    ).toContain("ExhaustionRecovered this turn");
  });

  it("attacks another tribe's unit on a neighbouring hex", () => {
    const view = {
      ...sampleView(1),
      tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["1,0"])],
    };
    const rooms = openWithView(withTileChoices(view, { units: { "0,0": { attack: ["1,0"] } } }));
    selectUnitOnForest();
    clickInList("Choose a tile for", "Attack");
    pressButton("Attack here: Human in Meadows");
    expect(rooms.room.sentMessages()).toEqual([]);
    pressButton("Attack: Human in Meadows");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "attack", from: "0,0", to: "1,0" }),
    ]);
    expect(rooms.room.sentMessages()[0]).not.toHaveProperty("settlement");
    expect(screen.getByRole("status").textContent).toBe("Attacking the unit.");
  });

  it("offers no action that needs a tile when the view lists no tile for it", () => {
    openWithView(sampleView(1));
    selectUnitOnForest();
    expect(screen.queryByRole("list", { name: "Choose a tile for" })).toBeNull();
  });

  it("creates a Human with the second parent and the tile chosen on the map", () => {
    const view = widerView();
    const rooms = openWithView(
      withTileChoices(
        { ...view, tribes: [sampleTribe(1, ["0,0", "1,0", "1,-1"]), sampleTribe(2, [])] },
        {
          units: {
            "0,0": {
              create: [
                { partner: "1,0", at: ["0,1"] },
                { partner: "1,-1", at: ["0,1"] },
              ],
            },
            "1,0": { create: [{ partner: "0,0", at: ["0,1"] }] },
          },
        },
      ),
    );
    selectUnitOnForest();
    clickInList("Choose a tile for", "Create a Human");
    expect(tileButtonNames()).toEqual(["Parent: Human in Meadows", "Parent: Human in Forest"]);
    pressButton("Parent: Human in Forest");
    pressButton("Choose: Human in Forest");
    expect(rooms.room.sentMessages()).toEqual([]);
    pressButton("New Human: Meadows with herds");
    pressButton("Create: Meadows with herds");
    clickInList("Your units", "Human on Hex 12, Meadows");
    clickInList("Choose a tile for", "Create a Human");
    pressButton("New Human: Meadows with herds");
    pressButton("Create: Meadows with herds");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "create", parents: ["0,0", "1,-1"], at: "0,1" }),
      expect.objectContaining({ type: "create", parents: ["1,0", "0,0"], at: "0,1" }),
    ]);
  });

  it("trades with another tribe for Food or Action", () => {
    const rooms = openWithView(sampleView(1));
    selectUnitOnForest();
    expect(buttonNames("Trade")).toEqual(["Trade with Bob for Food", "Trade with Bob for Action"]);
    fireEvent.click(screen.getByRole("button", { name: "Trade with Bob for Action" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "trade", with: 2, gain: "Action" }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Trading.");
  });

  it("explains a refused trade with a tribe not in the match in words", () => {
    const rooms = openWithView(sampleView(1));
    selectUnitOnForest();
    fireEvent.click(screen.getByRole("button", { name: "Trade with Bob for Food" }));
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
        reason: "invalid_choice",
      });
    });
    expect(screen.getByRole("alert").textContent).toContain(
      "a trade is with another tribe in the match",
    );
  });

  it("shows tapped and new units, the board's hex upgrades, and a refused action in words", () => {
    const tribe = sampleTribe(1, ["0,0", "1,0"], {
      upgrades: { Influence: 1, Strength: 0, Action: 2 },
    });
    const [onForest, onMeadows] = tribe.units;
    const units =
      onForest === undefined || onMeadows === undefined
        ? []
        : [
            { ...onForest, isTapped: true },
            { ...onMeadows, isNew: true },
          ];
    const rooms = openWithView({
      ...sampleView(1),
      tribes: [{ ...tribe, units }, sampleTribe(2, [])],
    });
    expect(buttonNames("Your units")).toEqual([
      "Human on Hex 2, Forest, tapped",
      "Human on Hex 12, Meadows, new",
    ]);
    const board = screen.getByRole("region", { name: "Your board" });
    expect(within(board).getByRole("list", { name: "Units" }).textContent).toBe(
      "Human on Hex 2, Forest, tappedHuman on Hex 12, Meadows, new",
    );
    expect(within(board).getByLabelText("Tracks").textContent).toContain(
      "Hex upgrades1 Influence, 2 Action",
    );
    clickInList("Your units", "Human on Hex 12, Meadows, new");
    fireEvent.click(screen.getByRole("button", { name: "Forage the land" }));
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
        reason: "unit_just_created",
      });
    });
    expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS.unit_just_created);
  });
});
