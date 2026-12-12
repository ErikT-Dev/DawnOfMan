import { describe, expect, it } from "vitest";
import { measurePhase } from "./measurePhase.ts";
import type { Transcript } from "./Transcript.ts";
import type { TranscriptEntry } from "./TranscriptEntry.ts";

const USAGE = { input: 1, cacheWrite: 2, cacheRead: 30, output: 4 };

function entry(branch: string, messageId: string, model = "claude-opus-5-5"): TranscriptEntry {
  return { timestamp: 1000, branch, model, messageId, usage: USAGE, isAfterOwnerWait: false };
}

describe("measuring a phase", () => {
  it("counts each model reply once, from helpers that touched the branch and the coordinator on it", () => {
    const transcripts: readonly Transcript[] = [
      { isHelper: false, entries: [entry("phase-03", "m1"), entry("master", "m2")] },
      {
        isHelper: true,
        entries: [
          entry("master", "h1", "claude-sonnet-5-5"),
          entry("phase-03", "h2"),
          entry("phase-03", "h2"),
        ],
      },
      { isHelper: true, entries: [entry("phase-02", "h3")] },
    ];
    const measured = measurePhase(transcripts, "phase-03");
    expect(measured.helpers).toBe(1);
    expect(measured.tokens).toBe(3 * 37);
    expect(measured.cacheReadTokens).toBe(90);
    expect(measured.outputTokens).toBe(12);
    expect(measured.tokensByModel).toEqual({ opus: 74, sonnet: 37 });
  });
});
