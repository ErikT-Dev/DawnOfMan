import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { ActionCheck } from "../shared/ActionCheck";
import type { ExperienceBox } from "../shared/ExperienceBox";
import { NO_ACTION_CHECKS } from "../shared/NO_ACTION_CHECKS";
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
import { withActionsRefused } from "./testing/withActionsRefused";

type Payable = {
  readonly boxes: ReadonlyArray<ExperienceBox>;
  readonly canClearMarks: boolean;
};

const NOTHING_PAYABLE: Payable = { boxes: [], canClearMarks: false };
const CLEAR_MARKS = "6 experience: Use all again, +1 victory point";
const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

function showView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function experienceButton(): HTMLElement {
  return screen.getByRole("button", { name: /^Experience \d+$/u });
}

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = showView(view);
  fireEvent.click(experienceButton());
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
  const { boxes, canClearMarks } = { ...NOTHING_PAYABLE, ...payable };
  const marked = tribe.markedBoxes ?? [];
  return {
    ...view,
    tribes: [sampleTribe(1, ["0,0"], tribe), sampleTribe(2, [])],
    own: {
      ...view.own,
      actionChecks: {
        ...view.own.actionChecks,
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

function boxButtons(): Readonly<Record<string, string>> {
  const section = screen.getByRole("region", { name: "Spend it on" });
  return Object.fromEntries(
    within(section)
      .getAllByRole("button")
      .filter((button) => button.textContent.includes(": "))
      .map((button) => [
        button.textContent,
        button.getAttribute("aria-disabled") === "true" ? "faded" : "offered",
      ]),
  );
}

function spokenAboutExperience(): string {
  const id = experienceButton().getAttribute("aria-describedby");
  return id === null ? "" : (document.getElementById(id)?.textContent ?? "");
}

describe("the Experience button", () => {
  it.each([
    { when: "a box can be used", view: viewWith({ experience: 1 }, { boxes: [1] }) },
    {
      when: "the marks can be cleared",
      view: viewWith({ experience: 6, markedBoxes: [1] }, { canClearMarks: true }),
    },
  ])("says it can be used while $when", ({ view }) => {
    showView(view);
    expect(spokenAboutExperience()).toBe("You can use it now.");
  });

  it.each([
    { when: "nothing can be paid for", view: viewWith({ experience: 0 }, {}) },
    {
      when: "it is another player's turn",
      view: withActionsRefused(viewWith({ experience: 10 }, { boxes: [1] }), "not_your_turn"),
    },
  ])("is as usual while $when", ({ view }) => {
    showView(view);
    expect(spokenAboutExperience()).toBe("");
  });

  it("is a plain box on another tribe's board", () => {
    showView(viewWith({}, { boxes: [1] }));
    pressButton("Bob's board");
    const board = screen.getByRole("region", { name: "Bob's board" });
    expect(within(board).getByLabelText("Experience").textContent).toBe("Experience1");
    expect(within(board).queryByRole("button", { name: /^Experience/u })).toBeNull();
  });
});

describe("the Experience window", () => {
  it("says what each part of spending experience costs and gives, faded when it cannot be paid for", () => {
    openWithView(viewWith({ experience: 4 }, { boxes: [1, 3] }));
    const window = screen.getByRole("dialog", { name: "Experience" });
    expect(window.textContent).toContain("Your experience: 4 of 10 Experience above 10 is lost.");
    expect(window.textContent).toContain("Every 5 craft+1");
    expect(whyNotOf("5 experience: +1 Strength")).toBe("Needs 5 Experience");
    expect(whyNotOf(CLEAR_MARKS)).toBe("No box is used yet.");
    expect(boxButtons()).toEqual({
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
    expect(boxButtons()).toMatchObject({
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

  it("stays open after spending, with the new amount", () => {
    const rooms = openWithView(viewWith({ experience: 4 }, { boxes: [1, 3] }));
    pressButton("1 experience: +1 Morale");
    deliverView(rooms, {
      ...viewWith({ experience: 3, markedBoxes: [1] }, { boxes: [3] }),
      stateVersion: 2,
    });
    const window = screen.getByRole("dialog", { name: "Experience" });
    expect(window.textContent).toContain("Your experience: 3 of 10");
    expect(boxButtons()).toMatchObject({
      "✓ used: +1 Morale": "faded",
      "3 experience: +1 Production": "offered",
    });
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it.each([
    { when: "after the match", change: { winners: [1] } satisfies Partial<PlayerView> },
    { when: "for a player who has left", change: {} },
  ])("still explains $when, with every button greyed out", ({ when, change }) => {
    const hasLeft = when !== "after the match";
    const view = viewWith({ experience: 10, resourceLimit: 4, markedBoxes: [3], hasLeft }, {});
    openWithView({ ...view, ...change, own: { ...view.own, actionChecks: NO_ACTION_CHECKS } });
    expect(boxButtons()).toEqual({
      "1 experience: +1 Morale": "faded",
      "✓ used: +1 Production": "faded",
      "5 experience: +1 Strength": "faded",
      "10 experience: Upkeep −1, +1 victory point": "faded",
      [CLEAR_MARKS]: "faded",
    });
    expect(whyNotOf(CLEAR_MARKS)).toBe("The match is over for your tribe.");
    expect(screen.queryByRole("group", { name: "Resources are full. Give up" })).toBeNull();
  });
});
