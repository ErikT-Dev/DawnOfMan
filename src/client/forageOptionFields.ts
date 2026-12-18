import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { PlentyChoice } from "../shared/PlentyChoice";
import type { Resource } from "../shared/Resource";
import type { ForageOptions } from "./ForageOptions";
import { needsPlentyChoice } from "./needsPlentyChoice";

export function forageOptionFields(
  view: PlayerView,
  foraged: HexKey,
  { makeRoom, plentyChoice }: ForageOptions,
): { readonly makeRoom?: Resource; readonly choice?: PlentyChoice } {
  return {
    ...(makeRoom === null ? {} : { makeRoom }),
    ...(needsPlentyChoice(view, foraged) ? { choice: plentyChoice } : {}),
  };
}
