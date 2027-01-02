import type { PlayedMatch } from "./PlayedMatch.ts";
import { TYPES_TO_TAKE_BACK } from "./TYPES_TO_TAKE_BACK.ts";

export function undoShortfalls(played: ReadonlyArray<PlayedMatch>): ReadonlyArray<string> {
  const takenBack = new Set<string>(played.flatMap(({ match }) => match.typesTakenBack));
  return TYPES_TO_TAKE_BACK.filter((type) => !takenBack.has(type)).map(
    (type) => `the simulated matches took back no ${type}`,
  );
}
