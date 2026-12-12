import type { TranscriptEntry } from "./TranscriptEntry.ts";

type Interval = readonly [number, number];

const LONGEST_WORKING_GAP_MS = 10 * 60 * 1000;

function workingIntervals(entries: readonly TranscriptEntry[]): readonly Interval[] {
  return entries.slice(1).flatMap((entry, index): readonly Interval[] => {
    const previous = entries[index];
    if (previous === undefined || entry.isAfterOwnerWait) {
      return [];
    }
    const gap = entry.timestamp - previous.timestamp;
    return gap > 0 && gap <= LONGEST_WORKING_GAP_MS ? [[previous.timestamp, entry.timestamp]] : [];
  });
}

function mergedLength(intervals: readonly Interval[]): number {
  const sorted = [...intervals].sort((first, second) => first[0] - second[0]);
  const totals = sorted.reduce(
    (sum, [start, end]) => {
      const from = Math.max(start, sum.reachedUntil);
      return {
        length: sum.length + Math.max(0, end - from),
        reachedUntil: Math.max(sum.reachedUntil, end),
      };
    },
    { length: 0, reachedUntil: Number.NEGATIVE_INFINITY },
  );
  return totals.length;
}

export function activeMinutesOf(transcripts: readonly (readonly TranscriptEntry[])[]): number {
  return Math.round(mergedLength(transcripts.flatMap(workingIntervals)) / 60000);
}
