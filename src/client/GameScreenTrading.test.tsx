import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { pressChoice } from "./testing/pressChoice";
import { pressInList } from "./testing/pressInList";
import { whyNotOf } from "./testing/whyNotOf";
import { withPossibleActions } from "./testing/withPossibleActions";

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function viewOfATrader(): PlayerView {
  const trader = sampleTribe(1, ["0,0"], { tradeResources: ["Skill", "Culture"] });
  return withPossibleActions({
    ...sampleView(1),
    tribes: [trader, sampleTribe(2, ["1,0"])],
  });
}

describe("trading on the game screen", () => {
  it("trades taking the tech rewards ticked and giving up the resource chosen", () => {
    const rooms = openWithView(viewOfATrader());
    fireEvent.click(
      within(screen.getByRole("list", { name: "Your units" })).getByRole("button", {
        name: "Human in Forest",
      }),
    );
    const rewards = screen.getByRole("group", { name: "Trade rewards to take" });
    expect(
      within(rewards)
        .getAllByRole("checkbox")
        .map((box) => box.parentElement?.textContent),
    ).toEqual(["Take Skill", "Take Culture"]);
    fireEvent.click(within(rewards).getByRole("checkbox", { name: "Take Culture" }));
    pressChoice("Give up when foraging fills the pool", "Opportunity");
    fireEvent.click(screen.getByRole("button", { name: "Trade with Bob for Food" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({
        type: "trade",
        with: 2,
        gain: "Food",
        resources: ["Culture"],
        makeRoom: "Opportunity",
      }),
    ]);
  });

  it("greys out a trade once the resources ticked cost more Influence than the tribe has", () => {
    const view = viewOfATrader();
    const checksByResourcesTaken = [
      { kind: "possible" },
      { kind: "possible" },
      { kind: "unpaid", needs: { Influence: 2 } },
    ] as const;
    const actionChecks = {
      ...view.own.actionChecks,
      trades: [{ with: 2, checksByResourcesTaken }] as const,
    };
    const rooms = openWithView({ ...view, own: { ...view.own, actionChecks } });
    pressInList("Your units", "Human in Forest");
    fireEvent.click(screen.getByRole("checkbox", { name: "Take Skill" }));
    expect(whyNotOf("Trade with Bob for Food")).toBeNull();
    fireEvent.click(screen.getByRole("checkbox", { name: "Take Culture" }));
    expect(whyNotOf("Trade with Bob for Food")).toBe("Needs 2 Influence");
    pressButton("Trade with Bob for Food");
    expect(rooms.room.sentMessages()).toEqual([]);
  });
});
