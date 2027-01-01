import type { HexEffect } from "../shared/HexEffect";
import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import { resourceLimitOf } from "./resourceLimitOf";
import { resourcesHeldCount } from "./resourcesHeldCount";
import type { Tribe } from "./Tribe";

function receivedOf(tribe: Tribe, gains: ReadonlyArray<HexEffect>, resource: Resource): number {
  const amount = gains.reduce((sum, gain) => sum + Math.max(0, gain[resource] ?? 0), 0);
  return resource === "Idea" ? Math.min(amount, tribe.resources.Idea > 0 ? 0 : 1) : amount;
}

export function doResourcesFit(tribe: Tribe, gains: ReadonlyArray<HexEffect>): boolean {
  const received = RESOURCES.reduce(
    (sum, resource) => sum + receivedOf(tribe, gains, resource),
    0,
  );
  return (
    received === 0 || resourcesHeldCount(tribe.resources) + received <= resourceLimitOf(tribe)
  );
}
