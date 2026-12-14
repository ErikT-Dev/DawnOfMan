import type { ResourcePool } from "../shared/ResourcePool";

export function resourcesHeldCount(resources: ResourcePool): number {
  return Object.values(resources).reduce((total, count) => total + count, 0);
}
