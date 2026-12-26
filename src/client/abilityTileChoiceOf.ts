import type { PlayerView } from "../shared/PlayerView";
import { abilityIntent } from "./abilityIntent";
import { abilityPlacesOf } from "./abilityPlacesOf";
import { goldTile } from "./goldTile";
import { isFreeToAct } from "./isFreeToAct";
import type { TileAction } from "./TileAction";
import type { TileChoice } from "./TileChoice";

type AbilityUse = Extract<TileAction, { readonly type: "use_ability" }>;

export function abilityTileChoiceOf(
  view: PlayerView,
  { ability, makeRoom }: AbilityUse,
): TileChoice | null {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  if (tribe === undefined || !isFreeToAct(view)) {
    return null;
  }
  const piece = ability.kind === "tap" ? ability.unit : "settlement";
  return {
    id: `use ${ability.tech}`,
    sentence: `Click the glowing tile of the ${piece} to use ${ability.tech} with.`,
    tiles: abilityPlacesOf(tribe, ability).map((at) =>
      goldTile(
        at,
        { label: "Use this", action: "Use" },
        abilityIntent(tribe, ability, at, makeRoom),
      ),
    ),
    closedTiles: [],
  };
}
