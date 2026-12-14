import { activeMinutesOf } from "./activeMinutesOf.ts";
import type { PhaseMeasurement } from "./PhaseMeasurement.ts";
import type { Transcript } from "./Transcript.ts";
import type { TranscriptEntry } from "./TranscriptEntry.ts";

function phaseEntries(transcript: Transcript, branch: string): readonly TranscriptEntry[] {
  const isOnBranch = transcript.entries.some((entry) => entry.branch === branch);
  if (transcript.isHelper) {
    return isOnBranch ? transcript.entries : [];
  }
  return transcript.entries.filter((entry) => entry.branch === branch);
}

function billedOnce(entries: readonly TranscriptEntry[]): readonly TranscriptEntry[] {
  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (entry.usage === null || entry.messageId === "" || seen.has(entry.messageId)) {
      return false;
    }
    seen.add(entry.messageId);
    return true;
  });
}

function modelFamily(model: string): string {
  return /opus|sonnet|haiku|fable/.exec(model)?.[0] ?? "other";
}

function tokensOf(entry: TranscriptEntry): number {
  return entry.usage === null
    ? 0
    : entry.usage.input + entry.usage.cacheWrite + entry.usage.cacheRead + entry.usage.output;
}

export function measurePhase(transcripts: readonly Transcript[], branch: string): PhaseMeasurement {
  const perTranscript = transcripts
    .map((transcript) => ({
      isHelper: transcript.isHelper,
      entries: phaseEntries(transcript, branch),
    }))
    .filter((part) => part.entries.length > 0);
  const billed = perTranscript.flatMap((part) => billedOnce(part.entries));
  const tokensByModel = billed.reduce<Readonly<Record<string, number>>>((sums, entry) => {
    const family = modelFamily(entry.model);
    return { ...sums, [family]: (sums[family] ?? 0) + tokensOf(entry) };
  }, {});
  return {
    activeMinutes: activeMinutesOf(perTranscript.map((part) => part.entries)),
    helpers: perTranscript.filter((part) => part.isHelper).length,
    tokens: billed.reduce((sum, entry) => sum + tokensOf(entry), 0),
    cacheReadTokens: billed.reduce((sum, entry) => sum + (entry.usage?.cacheRead ?? 0), 0),
    outputTokens: billed.reduce((sum, entry) => sum + (entry.usage?.output ?? 0), 0),
    tokensByModel,
    lastActivity: Math.max(
      0,
      ...perTranscript.flatMap((part) => part.entries.map((entry) => entry.timestamp)),
    ),
  };
}
