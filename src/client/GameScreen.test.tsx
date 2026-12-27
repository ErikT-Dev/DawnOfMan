import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { ANN_TOKEN } from "./testing/FakeSite";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openDiscoveries } from "./testing/openDiscoveries";
import { openGameScreen } from "./testing/openGameScreen";
import { tribeCardText } from "./testing/tribeCardText";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

describe("GameScreen", () => {
  it("opens the room's connection with the player's token and says it is connecting", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    expect(rooms.openedRoomCodes).toEqual(["ABCDEF"]);
    expect(rooms.room.latest().protocols).toEqual(["dawn-of-man", ANN_TOKEN]);
    expect(screen.getByText("Connecting to the match.")).toBeDefined();
  });

  it("shows the round, the season, whose turn it is, every tribe's shared counts and the units", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    const bob = sampleTribe(2, [], { influenceCount: 3, strength: 4, victoryPoints: 2, age: 1 });
    deliverView(rooms, { ...sampleView(1), tribes: [sampleTribe(1, ["0,0"]), bob] });
    expect(screen.getByRole("heading", { name: "Round 1" })).toBeDefined();
    expect(screen.getByText("Summer")).toBeDefined();
    expect(screen.getByText("Your turn")).toBeDefined();
    expect(
      within(screen.getByRole("list", { name: "Tribes" }))
        .getAllByRole("listitem")
        .map(tribeCardText),
    ).toEqual([
      "Ann (you) · blue · Playing · Influence 1, Strength 0, Victory points 0, Age 0 · 1 unit · 0 settlements · 0 end points · Time bank 15:00",
      "Bob · red · Waiting · Influence 3, Strength 4, Victory points 2, Age 1 · 0 units · 0 settlements · 0 end points · Time bank 15:00",
    ]);
    expect(screen.getByRole("list", { name: "Your units" }).textContent).toBe("Human in Forest");
    deliverView(rooms, { ...sampleView(2), round: 2, season: "winter", turn: 2 });
    expect(screen.getByText("Winter")).toBeDefined();
    expect(screen.getByText("Bob's turn")).toBeDefined();
  });

  it("shows the player's whole board, the card row and the event spots", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, sampleView(1));
    const board = screen.getByRole("region", { name: "Your board" });
    expect(
      ["Points", "Food and Health", "Tracks", "Supplies and gains"].map(
        (label) => within(board).getByLabelText(label).textContent,
      ),
    ).toEqual([
      "Victory points0Age0End points0",
      "Food4 of 6Health7 of 8",
      "Action2 of 2Influence1 of 1Strength0Strength in effect0Upkeep level0Experience1Craft2",
      "Exhaustion counters3 in supplyHolding places0 of 3 used",
    ]);
    expect(within(board).getByRole("heading", { name: "Resources 4 of 6" })).toBeDefined();
    expect(within(board).getByRole("list", { name: "Units" }).textContent).toBe("Human in Forest");
    expect(screen.queryByRole("list", { name: "Card row" })).toBeNull();
    openDiscoveries();
    expect(screen.getByRole("list", { name: "Cards held" }).textContent).toBe(
      "Free holding place".repeat(3),
    );
    expect(
      within(screen.getByRole("list", { name: "Card row" }))
        .getAllByRole("heading")
        .map((heading) => heading.textContent),
    ).toEqual(["Card 4", "Card 7", "Card 9"]);
    expect(
      within(screen.getByRole("list", { name: "Event spots" }))
        .getAllByRole("listitem")
        .map((spot) => spot.textContent.trim()),
    ).toEqual(["InhospitableTaiga", "Easy goingBerries", "PlentyEmpty"]);
  });

  it("opens another tribe's board from the tribes list, with its upkeep, boxes, units and cards", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    const bob = sampleTribe(2, ["1,0"], {
      upkeepLevel: 7,
      upkeepCost: { Food: 3, Culture: 0, Opportunity: 0 },
      markedBoxes: [1, 5],
      cards: [{ card: 7, discovered: ["Different Sounds"], mastered: [], chosen: {} }],
      unlocked: ["village"],
      homeTerrain: "Meadows",
    });
    const tappedBob = { ...bob, units: bob.units.map((unit) => ({ ...unit, isTapped: true })) };
    deliverView(rooms, { ...sampleView(1), tribes: [sampleTribe(1, ["0,0"]), tappedBob] });
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    expect(screen.getByRole("button", { name: "Bob's board" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
    const board = screen.getByRole("region", { name: "Bob's board" });
    const tracks = within(board).getByLabelText("Tracks").textContent;
    expect(tracks).toContain("Upkeep level7Upkeep cost3 Food");
    expect(tracks).not.toContain("Marked boxes");
    expect(within(board).getByLabelText("Supplies and gains").textContent).toContain(
      "Home terrainMeadowsUnlockedvillage",
    );
    expect(within(board).getByRole("list", { name: "Units" }).textContent).toBe(
      "Human in Meadows, tapped",
    );
    expect(within(board).getByRole("list", { name: "Card 7 techs" }).textContent).toContain(
      "Different Sounds, discovered: Culture +1 Culture",
    );
    fireEvent.click(screen.getByRole("button", { name: "Your board" }));
    expect(screen.getByRole("region", { name: "Your board" })).toBeDefined();
  });

  it("sends End turn and shows a rejection in words until it is dismissed", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, { ...sampleView(1), turn: 2 });
    fireEvent.click(screen.getByRole("button", { name: "End turn" }));
    expect(rooms.room.sentMessages()).toEqual([expect.objectContaining({ type: "end_turn" })]);
    expect(screen.getByRole("status").textContent).toBe("Ending the turn.");
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
        reason: "not_your_turn",
      });
    });
    expect(screen.getByRole("alert").textContent).toBe("It is not your turn.");
    expect(screen.getByRole("status").textContent).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("says what a player can still do when an action is refused at the 2,000 of the day", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, { ...sampleView(1), turn: 2 });
    fireEvent.click(screen.getByRole("button", { name: "End turn" }));
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: FIRST_ACTION,
        reason: "daily_limit_reached",
      });
    });
    expect(screen.getByRole("alert").textContent).toBe(
      "You have taken 2,000 actions today. Until 00:00 UTC you can only end your turn and answer the choices the game asks of you.",
    );
    expect(screen.getByRole("button", { name: "End turn" })).toBeDefined();
  });

  it("asks for a reload when the room speaks another protocol version", () => {
    const rooms = new FakeGameRooms();
    const reload = vi.fn();
    openGameScreen(rooms, reload);
    deliverView(rooms, sampleView(1));
    act(() => {
      rooms.room.deliver({
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: null,
        reason: "wrong_protocol_version",
      });
    });
    fireEvent.click(screen.getByRole("button", { name: "Reload" }));
    expect(reload).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "End turn" })).toBeNull();
  });

  it("says when the connection is lost and closes it when the screen closes", () => {
    const rooms = new FakeGameRooms();
    const { unmount } = openGameScreen(rooms);
    deliverView(rooms, sampleView(1));
    act(() => {
      rooms.room.dropConnection();
    });
    expect(screen.getByRole("status").textContent).toBe("The connection was lost. Reconnecting.");
    act(() => {
      rooms.room.runRetries();
      rooms.room.open();
    });
    expect(screen.getByRole("status").textContent).toBe("");
    unmount();
    expect(rooms.room.latest().isClosedByClient).toBe(true);
  });
});
