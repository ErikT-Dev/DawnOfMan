import type { PlayerView } from "../shared/PlayerView";
import { goldTile } from "./goldTile";
import type { TileAction } from "./TileAction";
import type { TileChoice } from "./TileChoice";
import { unitTilesAt } from "./unitTilesAt";

type Create = Extract<TileAction, { readonly type: "create" }>;

export function createChoiceOf(view: PlayerView, action: Create): TileChoice {
  const { unit } = action;
  const pairs = unitTilesAt(view, unit)?.create ?? [];
  const pair =
    pairs.length === 1 ? pairs[0] : pairs.find(({ partner }) => partner === action.partner);
  if (pair === undefined) {
    return {
      id: `create with ${unit}`,
      sentence: "Click the glowing tile of the second parent.",
      tiles: pairs.map(({ partner }) => ({
        at: partner,
        label: "Parent",
        action: "Choose",
        tone: "gold",
        hint: null,
        step: { kind: "go_on", action: { ...action, partner } },
      })),
      closedTiles: [],
    };
  }
  return {
    id: `create with ${unit} and ${pair.partner}`,
    sentence: "Click a glowing tile for the new Human.",
    tiles: pair.at.map((at) =>
      goldTile(
        at,
        { label: "New Human", action: "Create" },
        { type: "create", parents: [unit, pair.partner], at },
      ),
    ),
    closedTiles: [],
  };
}
