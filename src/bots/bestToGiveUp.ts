import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { spareResources } from "./spareResources";

function isBetterToGiveUp(tribe: TribeView, resource: Resource, than: Resource): boolean {
  const spare = spareResources(tribe);
  if (spare[resource] !== spare[than]) {
    return spare[resource] > spare[than];
  }
  return tribe.resources[resource] > tribe.resources[than];
}

export function bestToGiveUp(
  tribe: TribeView,
  resources: ReadonlyArray<Resource>,
): Resource | undefined {
  return resources.reduce<Resource | undefined>(
    (best, resource) =>
      best === undefined || isBetterToGiveUp(tribe, resource, best) ? resource : best,
    undefined,
  );
}
