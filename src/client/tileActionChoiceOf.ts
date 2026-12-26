import type { PlayerView } from "../shared/PlayerView";
import { abilityTileChoiceOf } from "./abilityTileChoiceOf";
import { attackChoiceOf } from "./attackChoiceOf";
import { createChoiceOf } from "./createChoiceOf";
import { goldTile } from "./goldTile";
import { helperChoiceOf } from "./helperChoiceOf";
import type { TileAction } from "./TileAction";
import type { TileChoice } from "./TileChoice";
import { tribeTileChoiceOf } from "./tribeTileChoiceOf";
import { unitTilesAt } from "./unitTilesAt";

type Domesticate = Extract<TileAction, { readonly type: "domesticate" }>;

function domesticateChoiceOf(view: PlayerView, { unit, kind }: Domesticate): TileChoice {
  const found = unitTilesAt(view, unit)?.domesticate.find((choices) => choices.kind === kind);
  return {
    id: `domesticate ${kind} from ${unit}`,
    sentence: `Click a glowing tile to domesticate its ${kind}.`,
    tiles: (found?.at ?? []).map((at) =>
      goldTile(
        at,
        { label: kind === "grains" ? "Grains" : "Animals", action: "Domesticate" },
        { type: "domesticate", kind, unit, at },
      ),
    ),
    closedTiles: [],
  };
}

function choiceFor(view: PlayerView, action: TileAction): TileChoice | null {
  switch (action.type) {
    case "attack":
      return attackChoiceOf(view, action);
    case "create":
      return createChoiceOf(view, action);
    case "build":
    case "upgrade":
    case "rebuild":
      return helperChoiceOf(view, action);
    case "domesticate":
      return domesticateChoiceOf(view, action);
    case "exhaust":
    case "recover":
    case "home_terrain":
      return tribeTileChoiceOf(view, action);
    case "use_ability":
      return abilityTileChoiceOf(view, action);
  }
}

export function tileActionChoiceOf(view: PlayerView, action: TileAction): TileChoice | null {
  const choice = choiceFor(view, action);
  return choice === null || choice.tiles.length === 0 ? null : choice;
}
