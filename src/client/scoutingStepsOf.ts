import type { ScoutingStep } from "./ScoutingStep";

const UNCOVER_NAMES = ["Uncover a tile", "Uncover a second tile", "Uncover a third tile"] as const;
const ONE_MORE = "Uncover one more tile";
const LAST_STEP = "Move or stay";

function progressOf(index: number, current: number): ScoutingStep["progress"] {
  if (index === current) {
    return "now";
  }
  return index < current ? "done" : "later";
}

export function scoutingStepsOf(opened: number, toOpen: number): ReadonlyArray<ScoutingStep> {
  const uncovering = [...Array(opened + toOpen).keys()].map(
    (index) => UNCOVER_NAMES[index] ?? ONE_MORE,
  );
  return [...uncovering, LAST_STEP].map((name, index) => ({
    name,
    progress: progressOf(index, opened),
  }));
}
