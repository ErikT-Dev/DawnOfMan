import { RESOURCES } from "../shared/RESOURCES";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";

export function heldResources(tribe: TribeView): ReadonlyArray<Resource> {
  return RESOURCES.filter((resource) => tribe.resources[resource] > 0);
}
