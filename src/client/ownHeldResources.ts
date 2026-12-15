import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import { heldResources } from "./heldResources";

export function ownHeldResources(view: PlayerView): ReadonlyArray<Resource> {
  const own = view.tribes.find((tribe) => tribe.seat === view.seat);
  return own === undefined ? [] : heldResources(own);
}
