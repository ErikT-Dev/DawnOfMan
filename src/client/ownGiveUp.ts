import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { ownHeldResources } from "./ownHeldResources";

export function ownGiveUp(view: PlayerView, chosen: Resource | null): Resource | null {
  return ownHeldResources(view).find((resource) => resource === chosen) ?? null;
}
