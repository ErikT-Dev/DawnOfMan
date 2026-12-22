import { describe, expect, it } from "vitest";
import { startWaterClock } from "./startWaterClock";

type FakeScreen = {
  readonly ticks: Array<number>;
  readonly runFor: (seconds: number, refreshesPerSecond: number) => void;
  readonly stop: () => void;
  readonly isWaiting: () => boolean;
};

function fakeScreen(isPageHidden: () => boolean): FakeScreen {
  const ticks: Array<number> = [];
  let waiting: ((nowMs: number) => void) | null = null;
  let nowMs = 0;
  const stop = startWaterClock({
    requestFrame: (step) => {
      waiting = step;
      return 1;
    },
    cancelFrame: () => {
      waiting = null;
    },
    isPageHidden,
    onTick: (seconds) => ticks.push(seconds),
  });
  return {
    ticks,
    stop,
    isWaiting: () => waiting !== null,
    runFor: (seconds, refreshesPerSecond) => {
      const refreshes = Math.round(seconds * refreshesPerSecond);
      for (let refresh = 0; refresh < refreshes; refresh += 1) {
        nowMs += 1000 / refreshesPerSecond;
        const step = waiting;
        waiting = null;
        step?.(nowMs);
      }
    },
  };
}

describe("startWaterClock", () => {
  it("moves the water at most 30 times a second on a 60 Hz screen", () => {
    const screen = fakeScreen(() => false);
    screen.runFor(10, 60);
    expect(screen.ticks.length).toBeGreaterThanOrEqual(295);
    expect(screen.ticks.length).toBeLessThanOrEqual(300);
  });

  it("moves the water at most 30 times a second on a 144 Hz screen", () => {
    const screen = fakeScreen(() => false);
    screen.runFor(10, 144);
    expect(screen.ticks.length).toBeGreaterThanOrEqual(280);
    expect(screen.ticks.length).toBeLessThanOrEqual(300);
  });

  it("gives the time in seconds", () => {
    const screen = fakeScreen(() => false);
    screen.runFor(2, 60);
    expect(screen.ticks.at(-1)).toBeCloseTo(2, 1);
  });

  it("does not move the water while the page is hidden", () => {
    const screen = fakeScreen(() => true);
    screen.runFor(5, 60);
    expect(screen.ticks).toEqual([]);
  });

  it("stops asking for frames when stopped", () => {
    const screen = fakeScreen(() => false);
    screen.runFor(1, 60);
    screen.stop();
    expect(screen.isWaiting()).toBe(false);
  });
});
