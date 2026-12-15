import { resourceLimitOf } from "./resourceLimitOf";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import { resourcesHeldCount } from "./resourcesHeldCount";
import type { Tribe } from "./Tribe";

function withResource(tribe: Tribe, resource: Resource): Tribe {
  return { ...tribe, resources: { ...tribe.resources, [resource]: tribe.resources[resource] + 1 } };
}

export function gainResource(
  tribe: Tribe,
  resource: Resource,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  if (resource === "Idea" && tribe.resources.Idea > 0) {
    return { ok: true, value: tribe };
  }
  if (resourcesHeldCount(tribe.resources) < resourceLimitOf(tribe)) {
    return { ok: true, value: withResource(tribe, resource) };
  }
  if (makeRoom === undefined) {
    return { ok: true, value: tribe };
  }
  if (tribe.resources[makeRoom] === 0) {
    return { ok: false, error: "pool_full" };
  }
  const roomMade = {
    ...tribe,
    resources: { ...tribe.resources, [makeRoom]: tribe.resources[makeRoom] - 1 },
  };
  return { ok: true, value: withResource(roomMade, resource) };
}
