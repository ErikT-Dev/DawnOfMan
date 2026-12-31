import { act, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { ActionCheck } from "../shared/ActionCheck";
import type { ExperienceBox } from "../shared/ExperienceBox";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { sampleTribe } from "../shared/testing/sampleTribe";
import type { TribeView } from "../shared/TribeView";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { choicesIn } from "./testing/choicesIn";
import { pressChoice } from "./testing/pressChoice";
import { whyNotOf } from "./testing/whyNotOf";

type Payable = {
  readonly boxes: ReadonlyArray<ExperienceBox>;
  readonly canClearMarks: boolean;
  readonly canTurnIntoCraft: boolean;
};

const NOTHING_PAYABLE: Payable = { boxes: [], canClearMarks: false, canTurnIntoCraft: false };
const CLEAR_MARKS = "6 experience: Use all again, +1 victory point";
const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function checkOf(
  isPayable: boolean,
  needs: Extract<ActionCheck, { kind: "unpaid" }>["needs"],
): ActionCheck {
  return isPayable ? { kind: "possible" } : { kind: "unpaid", needs };
}

function viewWith(tribe: Partial<TribeView>, payable: Partial<Payable>): PlayerView {
  const view = sampleView(1);
  const { boxes, canClearMarks, canTurnIntoCraft } = { ...NOTHING_PAYABLE, ...payable };
  const marked = tribe.markedBoxes ?? [];
  return {
    ...view,
    tribes: [sampleTribe(1, ["0,0"], tribe), sampleTribe(2, [])],
    own: {
      ...view.own,
      actionChecks: {
        ...view.own.actionChecks,
        influenceToCraft: checkOf(canTurnIntoCraft, { Influence: 1 }),
        clearMarks:
          marked.length === 0
            ? { kind: "refused", reason: "no_target" }
            : checkOf(canClearMarks, { Experience: 6 }),
        experienceBoxes: EXPERIENCE_BOXES.map((box) => ({
          box,
          check: marked.includes(box)
            ? { kind: "refused", reason: "box_marked" }
            : checkOf(boxes.includes(box), { Experience: box }),
        })),
      },
    },
  };
}

function boardButtons(sectionName: string): Readonly<Record<string, string>> {
  const section = screen.queryByRole("region", { name: sectionName });
  const buttons = section === null ? [] : within(section).getAllByRole("button");
  return Object.fromEntries(
    buttons.map((button) => [
      button.textContent,
      button.getAttribute("aria-disabled") === "true" ? "faded" : "offered",
    ]),
  );
}

describe("the board actions", () => {
  it("turns Influence into craft from the player's own board", () => {
    const rooms = openWithView(viewWith({}, { canTurnIntoCraft: true }));
    expect(boardButtons("Board actions")).toEqual({ "1 Influence: +1 craft": "offered" });
    pressButton("1 Influence: +1 craft");
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "influence_to_craft", stateVersion: 1 }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Turning Influence into craft.");
  });

  it("offers only what the view says can be paid for, whatever the tribe holds", () => {
    const rooms = openWithView(viewWith({ experience: 10, influence: 1 }, {}));
    expect(boardButtons("Board actions")).toEqual({ "1 Influence: +1 craft": "faded" });
    expect(new Set(Object.values(boardButtons("Spend experience")))).toEqual(new Set(["faded"]));
    expect(whyNotOf("1 Influence: +1 craft")).toBe("Needs 1 Influence");
    expect(whyNotOf("3 experience: +1 Production")).toBe("Needs 3 Experience");
    expect(whyNotOf(CLEAR_MARKS)).toBe("No box is used yet.");
    pressButton("1 Influence: +1 craft");
    expect(rooms.room.sentMessages()).toEqual([]);
  });

  it("says what each part of spending experience costs and gives, faded when it cannot be paid for", () => {
    openWithView(viewWith({ experience: 4 }, { boxes: [1, 3] }));
    expect(screen.getByRole("heading", { name: "Spend experience (4 of 10)" })).toBeDefined();
    expect(boardButtons("Spend experience")).toEqual({
      "1 experience: +1 Morale": "offered",
      "3 experience: +1 Production": "offered",
      "5 experience: +1 Strength": "faded",
      "10 experience: Upkeep −1, +1 victory point": "faded",
      [CLEAR_MARKS]: "faded",
    });
    expect(screen.queryByRole("group", { name: "Resources are full. Give up" })).toBeNull();
  });

  it("ticks a used box and offers to use all again", () => {
    const rooms = openWithView(
      viewWith({ experience: 7, markedBoxes: [1] }, { boxes: [3, 5], canClearMarks: true }),
    );
    expect(boardButtons("Spend experience")).toMatchObject({
      "✓ used: +1 Morale": "faded",
      [CLEAR_MARKS]: "offered",
    });
    expect(whyNotOf("✓ used: +1 Morale")).toBe("This box is used until you use all boxes again.");
    pressButton(CLEAR_MARKS);
    expect(rooms.room.sentMessages()).toEqual([expect.objectContaining({ type: "clear_marks" })]);
    expect(screen.getByRole("status").textContent).toBe(
      "Making the experience boxes usable again.",
    );
  });

  it("asks for a resource to give up only when the resources are full", () => {
    const rooms = openWithView(viewWith({ resourceLimit: 4 }, { boxes: [1, 3, 5] }));
    const giveUp = "Resources are full. Give up";
    expect(choicesIn(giveUp)).toEqual(["Nothing", "Opportunity", "Culture", "Production"]);
    pressButton("5 experience: +1 Strength");
    pressChoice(giveUp, "Culture");
    pressButton("3 experience: +1 Production");
    const [first, second] = rooms.room.sentMessages();
    expect(first).toEqual(expect.objectContaining({ type: "spend_experience", box: 5 }));
    expect(first).not.toHaveProperty("makeRoom");
    expect(second).toEqual(
      expect.objectContaining({ type: "spend_experience", box: 3, makeRoom: "Culture" }),
    );
  });

  it("shows a refused box, cost and full pool in words", () => {
    const rooms = openWithView(sampleView(1));
    pressButton("1 experience: +1 Morale");
    for (const reason of ["box_marked", "cannot_pay", "pool_full"] as const) {
      act(() => {
        rooms.room.deliver({
          type: "rejected",
          protocolVersion: PROTOCOL_VERSION,
          actionId: FIRST_ACTION,
          reason,
        });
      });
      expect(screen.getByRole("alert").textContent).toBe(REASON_TEXTS[reason]);
    }
  });

  it("shows only on the player's own board", () => {
    openWithView(sampleView(1));
    pressButton("Bob's board");
    expect(boardButtons("Board actions")).toEqual({});
    expect(boardButtons("Spend experience")).toEqual({});
  });
});
