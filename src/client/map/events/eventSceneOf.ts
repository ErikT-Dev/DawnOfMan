import type { EventSpot } from "../../../shared/EventSpot";
import type { EventScene } from "./EventScene";

const STORM: EventScene = { hasStorm: true, glows: [], hasAnimals: false, hasBaskets: false };

export function eventSceneOf(spots: ReadonlyArray<EventSpot>): EventScene {
  if (spots.includes("Inhospitable")) {
    return STORM;
  }
  const glows = spots.filter((spot) => spot !== "Inhospitable");
  return {
    hasStorm: false,
    glows,
    hasAnimals: glows.includes("Easy going"),
    hasBaskets: glows.includes("Plenty"),
  };
}
