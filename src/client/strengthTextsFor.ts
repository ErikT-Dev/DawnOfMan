import type { TribeView } from "../shared/TribeView";
import type { StrengthTexts } from "./StrengthTexts";

function inBracketsText(tribe: TribeView, otherTribe: string | null): string {
  const { strength, strengthInEffect } = tribe;
  const [has, gained, morning] =
    otherTribe === null
      ? ["You have", "Strength you gain", "your next morning"]
      : ["The tribe has", "Strength it gains", "its next morning"];
  return strength === strengthInEffect
    ? `All of it counts in combat now. ${gained} during a turn counts from ${morning}; until then, what counts now stands in brackets.`
    : `${has} ${String(strength)}. The ${String(strengthInEffect)} in brackets is what counts in combat now: ${gained} during a turn counts from ${morning}.`;
}

export function strengthTextsFor(tribe: TribeView, otherTribe: string | null): StrengthTexts {
  const inBrackets = inBracketsText(tribe, otherTribe);
  return otherTribe === null
    ? {
        explanation:
          "Strength is how strong your tribe is in combat, both when it attacks and when it is attacked.",
        heading: "Your Strength:",
        inBrackets,
        strongest: "You are stronger than every other tribe",
        raisesUpkeep: "Every 4 Strength raises your upkeep level",
      }
    : {
        explanation: `Strength is how strong ${otherTribe}'s tribe is in combat, both when it attacks and when it is attacked.`,
        heading: `${otherTribe}'s Strength:`,
        inBrackets,
        strongest: "It is stronger than every other tribe",
        raisesUpkeep: "Every 4 Strength raises its upkeep level",
      };
}
