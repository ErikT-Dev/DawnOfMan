import { act, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { ClockView } from "../shared/ClockView";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { tribeCardText } from "./testing/tribeCardText";

const BROWSER_START = 100_000;
const SERVER_NOW = 5_000_000;

function viewWithClock(clock: ClockView, overrides: Partial<PlayerView> = {}): PlayerView {
  return { ...sampleView(1), clock, ...overrides };
}

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view, SERVER_NOW);
  return rooms;
}

function clockValue(term: string): string | null | undefined {
  return screen.getByText(term, { selector: "dt" }).nextElementSibling?.textContent;
}

function topBarTimes(): ReadonlyArray<string> {
  return ["Turn ends in", "Free time", "Time bank"].map(
    (term) => `${term} ${clockValue(term) ?? ""}`,
  );
}

function tribeLines(): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: "Tribes" }))
    .getAllByRole("listitem")
    .map(tribeCardText);
}

function waitSeconds(seconds: number): void {
  act(() => {
    vi.advanceTimersByTime(seconds * 1000);
  });
}

describe("GameScreen time", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: BROWSER_START });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("counts the turn, the player's free time and time bank down each second in the top bar", () => {
    openWithView(
      viewWithClock({
        kind: "turn",
        seat: 1,
        deadline: SERVER_NOW + 70_500,
        freeTimeEndsAt: SERVER_NOW + 10_000,
      }),
    );
    expect(topBarTimes()).toEqual(["Turn ends in 1:10", "Free time 0:10", "Time bank 15:00"]);
    waitSeconds(15);
    expect(topBarTimes()).toEqual(["Turn ends in 0:55", "Free time 0:00", "Time bank 14:55"]);
    waitSeconds(60);
    expect(topBarTimes()).toEqual(["Turn ends in 0:00", "Free time 0:00", "Time bank 13:59"]);
  });

  it("shows every tribe's time bank at the end of its line, counting down only for the player whose clock runs", () => {
    openWithView(
      viewWithClock(
        { kind: "turn", seat: 2, deadline: SERVER_NOW + 600_000, freeTimeEndsAt: SERVER_NOW },
        { turn: 2, tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, [], { timeBankMs: 61_999 })] },
      ),
    );
    expect(topBarTimes()).toEqual(["Turn ends in 10:00", "Free time -", "Time bank 15:00"]);
    expect(tribeLines().map((line) => line.split(" · ").at(-1))).toEqual([
      "Time bank 15:00",
      "Time bank 1:01",
    ]);
    waitSeconds(2);
    expect(tribeLines().map((line) => line.split(" · ").at(-1))).toEqual([
      "Time bank 15:00",
      "Time bank 0:59",
    ]);
  });

  it("stops the turn's time while a choice waits and shows the chooser the seconds left to choose", () => {
    openWithView(
      viewWithClock(
        {
          kind: "choice",
          seat: 1,
          deadline: SERVER_NOW + 30_000,
          freeTimeEndsAt: SERVER_NOW + 5_000,
        },
        { waitingChoice: { kind: "lose_unit", by: 1 } },
      ),
    );
    expect(clockValue("Turn ends in")).toBe("Paused");
    expect(screen.getByText("Time left to choose: 0:30")).toBeDefined();
    waitSeconds(10);
    expect(screen.getByText("Time left to choose: 0:20")).toBeDefined();
    expect(topBarTimes()).toEqual(["Turn ends in Paused", "Free time 0:00", "Time bank 14:55"]);
  });

  it("corrects for a browser clock that differs from the server's", () => {
    vi.setSystemTime(BROWSER_START + 3_600_000);
    openWithView(
      viewWithClock({
        kind: "turn",
        seat: 1,
        deadline: SERVER_NOW + 90_000,
        freeTimeEndsAt: SERVER_NOW + 30_000,
      }),
    );
    expect(topBarTimes()).toEqual(["Turn ends in 1:30", "Free time 0:30", "Time bank 15:00"]);
  });

  it("marks a player who is not connected as away, also in a view with the same state version", () => {
    const rooms = openWithView(sampleView(3));
    expect(tribeLines().map((line) => line.split(" · ")[2])).toEqual(["Playing", "Waiting"]);
    deliverView(
      rooms,
      { ...sampleView(3), tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, [], { isAway: true })] },
      SERVER_NOW,
    );
    expect(tribeLines().map((line) => line.split(" · ")[2])).toEqual(["Playing", "Away"]);
  });
});
