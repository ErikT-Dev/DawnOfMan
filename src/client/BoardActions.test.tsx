import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { ActionCheck } from "../shared/ActionCheck";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { whyNotOf } from "./testing/whyNotOf";

const INTO_CRAFT = "1 Influence: +1 craft";

function openWith(influenceToCraft: ActionCheck): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  const view = sampleView(1);
  const actionChecks = { ...view.own.actionChecks, influenceToCraft };
  deliverView(rooms, { ...view, own: { ...view.own, actionChecks } });
  return rooms;
}

describe("the board actions", () => {
  it("turns Influence into craft from the player's own board", () => {
    const rooms = openWith({ kind: "possible" });
    const actions = screen.getByRole("region", { name: "Board actions" });
    expect(within(actions).getAllByRole("button")).toHaveLength(1);
    pressButton(INTO_CRAFT);
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "influence_to_craft", stateVersion: 1 }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Turning Influence into craft.");
  });

  it("offers only what the view says can be paid for, whatever the tribe holds", () => {
    const rooms = openWith({ kind: "unpaid", needs: { Influence: 1 } });
    expect(whyNotOf(INTO_CRAFT)).toBe("Needs 1 Influence");
    pressButton(INTO_CRAFT);
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("shows only on the player's own board", () => {
    openWith({ kind: "possible" });
    pressButton("Bob's board");
    expect(screen.queryByRole("region", { name: "Board actions" })).toBeNull();
  });
});
