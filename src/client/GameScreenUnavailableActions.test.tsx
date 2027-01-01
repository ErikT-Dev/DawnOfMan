import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { ActionCheck } from "../shared/ActionCheck";
import type { PlayerView } from "../shared/PlayerView";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { selectInTribe } from "./testing/selectInTribe";
import { usableButtonNames } from "./testing/usableButtonNames";
import { whyNotOf } from "./testing/whyNotOf";
import { withActionsRefused } from "./testing/withActionsRefused";

const TAPPED: ActionCheck = { kind: "refused", reason: "unit_tapped" };
const NO_ENEMY: ActionCheck = { kind: "refused", reason: "no_target" };
const TOO_STRONG: ActionCheck = { kind: "refused", reason: "strength_too_low" };
const NO_HUNTING: ActionCheck = { kind: "refused", reason: "cannot_hunt" };
const POSSIBLE: ActionCheck = { kind: "possible" };

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  selectInTribe("Human in Forest");
  return rooms;
}

function withUnitActions(actions: ReadonlyArray<UnitActionCheck>): PlayerView {
  const view = sampleView(1);
  const { actionChecks } = view.own;
  const units = [{ unit: "0,0", canAct: true, actions }] as const;
  return { ...view, own: { ...view.own, actionChecks: { ...actionChecks, units } } };
}

describe("greyed out buttons on the game screen", () => {
  it("does nothing when a greyed out button is clicked and says why when it is pointed at or reached", () => {
    const rooms = openWithView(
      withUnitActions([
        { action: "forage", check: { kind: "unpaid", needs: { Action: 1 } } },
        { action: "hunt", check: TAPPED },
        { action: "create", check: TAPPED },
      ]),
    );
    const forage = screen.getByRole("button", { name: "Forage the land" });
    for (const name of ["Forage the land", "Hunt on this hex", "Create a Human"]) {
      pressButton(name);
    }
    expect(rooms.room.sentMessages()).toEqual([]);
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.mouseEnter(forage);
    expect(screen.getByRole("tooltip").textContent).toBe("Needs 1 Action");
    fireEvent.mouseLeave(forage);
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.focus(screen.getByRole("button", { name: "Hunt on this hex" }));
    expect(screen.getByRole("tooltip").textContent).toBe("This unit is tapped.");
  });

  it("keeps the reason hidden when the panel still scrolls as the mouse leaves the button", () => {
    openWithView(withUnitActions([{ action: "forage", check: TAPPED }]));
    const forage = screen.getByRole("button", { name: "Forage the land" });
    fireEvent.mouseEnter(forage);
    act(() => {
      forage.dispatchEvent(new MouseEvent("mouseout", { bubbles: true }));
      window.dispatchEvent(new Event("scroll"));
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("shows no reason on a button that can be used", () => {
    openWithView(withUnitActions([{ action: "forage", check: POSSIBLE }]));
    fireEvent.mouseEnter(screen.getByRole("button", { name: "Forage the land" }));
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(whyNotOf("Forage the land")).toBeNull();
  });

  it("greys out every action, trade and End turn in another player's turn", () => {
    openWithView(withActionsRefused({ ...sampleView(1), turn: 2 }, "not_your_turn"));
    for (const list of ["Unit actions", "Choose a tile for", "Trade"]) {
      expect(usableButtonNames(list)).toEqual([]);
    }
    expect(whyNotOf("End turn")).toBe("It is not your turn.");
    expect(whyNotOf("Trade with Bob for Food")).toBe("It is not your turn.");
  });

  it("shows only the actions the view names for the unit, each with a reason of its own", () => {
    openWithView(
      withUnitActions([
        { action: "hunt", check: NO_HUNTING },
        { action: "attack", check: NO_ENEMY },
        { action: "attack_settlement", check: TOO_STRONG },
      ]),
    );
    expect(screen.queryByRole("button", { name: "Forage the land" })).toBeNull();
    expect(whyNotOf("Hunt on this hex")).toBe("A Human cannot hunt from age 2 on.");
    expect(whyNotOf("Attack")).toBe("There is no enemy unit next to this one.");
    for (const name of ["Attack and take the settlement", "Attack and destroy the settlement"]) {
      expect(whyNotOf(name)).toBe("The settlement is too strong for this unit.");
    }
  });

  it("says what keeps the unit from attacking the enemy next to it", () => {
    openWithView(
      withUnitActions([
        { action: "attack", check: { kind: "refused", reason: "invalid_choice" } },
        { action: "attack_settlement", check: { kind: "refused", reason: "cannot_enter" } },
      ]),
    );
    expect(whyNotOf("Attack")).toBe("The enemy is in a settlement, which has its own buttons.");
    expect(whyNotOf("Attack and take the settlement")).toBe(
      "This unit cannot enter the settlement's tile.",
    );
  });

  it("says that the enemy's tile cannot be entered", () => {
    openWithView(
      withUnitActions([{ action: "attack", check: { kind: "refused", reason: "cannot_enter" } }]),
    );
    expect(whyNotOf("Attack")).toBe("This unit cannot enter the enemy's tile.");
  });

  it("names the event as the reason on an Inhospitable tile", () => {
    const view = withUnitActions([{ action: "hunt", check: NO_HUNTING }]);
    openWithView({
      ...view,
      hexes: view.hexes.map((hex) =>
        hex.kind === "face_up" ? { ...hex, eventSpot: "Inhospitable" } : hex,
      ),
    });
    expect(whyNotOf("Hunt on this hex")).toBe(
      "No unit can forage or hunt on an Inhospitable tile.",
    );
  });
});
