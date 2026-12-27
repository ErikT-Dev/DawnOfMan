import { RESOURCES } from "../shared/RESOURCES";
import type { TribeView } from "../shared/TribeView";

export function heldResourceCount({ resources }: Pick<TribeView, "resources">): number {
  return RESOURCES.reduce((total, resource) => total + resources[resource], 0);
}
