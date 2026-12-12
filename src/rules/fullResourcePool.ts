import type { Resource } from "../shared/Resource";
import type { ResourcePool } from "../shared/ResourcePool";

export function fullResourcePool(
  resources: Readonly<Partial<Record<Resource, number>>>,
): ResourcePool {
  return {
    Opportunity: resources.Opportunity ?? 0,
    Skill: resources.Skill ?? 0,
    Culture: resources.Culture ?? 0,
    Morale: resources.Morale ?? 0,
    Production: resources.Production ?? 0,
    Idea: resources.Idea ?? 0,
    Birth: resources.Birth ?? 0,
  };
}
