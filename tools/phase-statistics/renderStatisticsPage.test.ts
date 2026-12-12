import { describe, expect, it } from "vitest";
import type { PhaseStatistics } from "./PhaseStatistics.ts";
import { renderStatisticsPage } from "./renderStatisticsPage.ts";

const ROW: PhaseStatistics = {
  phase: "03",
  name: "Map and setup",
  activeMinutes: 174,
  helpers: 15,
  tokens: 10_000_000,
  cacheReadTokens: 9_000_000,
  outputTokens: 500_000,
  tokensByModel: { opus: 9_600_000, sonnet: 400_000 },
  lastActivity: Date.parse("2026-12-12T15:30:00Z"),
  weeklyUsageAtStart: 30,
  weeklyUsageAtEnd: 42,
};

describe("the phase statistics page", () => {
  it("shows one row per phase with its time, tokens and weekly usage", () => {
    expect(renderStatisticsPage([ROW])).toContain(
      "| 03 Map and setup | 2026-12-12 | 2 h 54 min | 15 | 1.0 M | 0.5 M | 9.0 M | 96 % | 12 % (30 → 42) |",
    );
  });

  it("says when the owner did not note the weekly usage", () => {
    expect(renderStatisticsPage([{ ...ROW, weeklyUsageAtEnd: null }])).toContain("| not noted |");
  });
});
