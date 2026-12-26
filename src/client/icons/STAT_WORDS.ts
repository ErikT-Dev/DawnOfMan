import { EXTRA_TYPES } from "../../shared/EXTRA_TYPES";
import { RESOURCES } from "../../shared/RESOURCES";
import type { StatWord } from "./StatWord";

const NAMES_AS_WRITTEN = [
  ...EXTRA_TYPES.filter((name) => name !== "Mountain"),
  ...RESOURCES.filter((name) => name !== "Idea"),
  "Food",
  "Health",
  "Influence",
  "Strength",
  "Experimenting",
] as const;

export const STAT_WORDS: ReadonlyArray<StatWord> = [
  { pattern: "victory points?", icon: "Victory points" },
  { pattern: "end points?", icon: "End points" },
  { pattern: "upkeep(?: level| cost)?", icon: "Upkeep" },
  { pattern: "(?:mastered ages|age)", icon: "Age" },
  { pattern: "experience", icon: "Experience" },
  { pattern: "action(?! needs)", icon: "Action" },
  { pattern: "craft", icon: "Craft" },
  { pattern: "ideas?", icon: "Idea" },
  { pattern: "mountain(?! belt)", icon: "Mountain" },
  ...NAMES_AS_WRITTEN.map((name) => ({ pattern: name, icon: name })),
];
