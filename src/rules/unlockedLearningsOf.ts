import type { CardTech } from "../shared/CardTech";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { LastingLearning } from "../shared/LastingLearning";
import type { LearningSource } from "../shared/LearningSource";
import type { LockedPart } from "../shared/LockedPart";
import { AGE_UNLOCKS } from "./AGE_UNLOCKS";
import type { Tribe } from "./Tribe";

type UnlockingTribe = Pick<Tribe, "cards" | "complete" | "masteredAges" | "unlocked">;

function discoveredTechsOf(tribe: UnlockingTribe): ReadonlyArray<CardTech> {
  return [...tribe.cards, ...tribe.complete].flatMap((held) =>
    cardTechsOf(held.card).filter(({ name }) => held.discovered.includes(name)),
  );
}

function unlockSourceOf(
  tribe: UnlockingTribe,
  discovered: ReadonlyArray<CardTech>,
  part: LockedPart,
): LearningSource {
  const tech = discovered.find(({ unlocks }) => unlocks.includes(part));
  if (tech !== undefined) {
    return { kind: "tech", tech: tech.name };
  }
  const age = tribe.masteredAges.find((mastered) => AGE_UNLOCKS[mastered]?.includes(part));
  return age === undefined ? { kind: "met_tribe" } : { kind: "age", age };
}

export function unlockedLearningsOf(tribe: UnlockingTribe): ReadonlyArray<LastingLearning> {
  if (tribe.unlocked.length === 0) {
    return [];
  }
  const discovered = discoveredTechsOf(tribe);
  return tribe.unlocked.map((part) => ({
    kind: "unlocked",
    part,
    from: unlockSourceOf(tribe, discovered, part),
  }));
}
