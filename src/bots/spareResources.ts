import { RESOURCES } from "../shared/RESOURCES";
import type { ResourcePool } from "../shared/ResourcePool";
import type { TribeView } from "../shared/TribeView";
import { PRODUCTION_FORAGE_NEEDS } from "./PRODUCTION_FORAGE_NEEDS";

export function spareResources(tribe: TribeView): ResourcePool {
  const { Skill, Morale } = tribe.resources;
  const kept: ResourcePool = {
    Opportunity: Math.max(0, PRODUCTION_FORAGE_NEEDS - Skill),
    Skill: PRODUCTION_FORAGE_NEEDS,
    Culture: Math.max(0, PRODUCTION_FORAGE_NEEDS - Morale),
    Morale: PRODUCTION_FORAGE_NEEDS,
    Production: Number.POSITIVE_INFINITY,
    Idea: Number.POSITIVE_INFINITY,
    Birth: Number.POSITIVE_INFINITY,
  };
  const spare = RESOURCES.map((resource): [string, number] => [
    resource,
    Math.max(0, tribe.resources[resource] - kept[resource]),
  ]);
  return { ...tribe.resources, ...Object.fromEntries(spare) };
}
