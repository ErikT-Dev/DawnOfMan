import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { SettlementLevel } from "../shared/SettlementLevel";
import { goldTile } from "./goldTile";
import type { TileAction } from "./TileAction";
import type { TileChoice } from "./TileChoice";
import type { TileToChoose } from "./TileToChoose";
import { unitTilesAt } from "./unitTilesAt";

type HelpedAction = Extract<TileAction, { readonly type: "build" | "upgrade" | "rebuild" }>;

function rebuildTiles(
  view: PlayerView,
  at: HexKey,
  level: SettlementLevel,
): ReadonlyArray<TileToChoose> {
  const found = unitTilesAt(view, at)?.rebuild.find((choices) => choices.level === level);
  return (found?.helpers ?? []).map((helper) =>
    goldTile(
      helper,
      { label: "Helper", action: "Rebuild" },
      { type: "rebuild", at, helper, level },
    ),
  );
}

function helperTiles(view: PlayerView, action: HelpedAction): ReadonlyArray<TileToChoose> {
  const at = action.unit;
  const choices = unitTilesAt(view, at);
  switch (action.type) {
    case "build":
      return (choices?.buildHelpers ?? []).map((helper) =>
        goldTile(helper, { label: "Helper", action: "Build" }, { type: "build", at, helper }),
      );
    case "upgrade":
      return (choices?.upgradeHelpers ?? []).map((helper) =>
        goldTile(helper, { label: "Helper", action: "Upgrade" }, { type: "upgrade", at, helper }),
      );
    case "rebuild":
      return rebuildTiles(view, at, action.level);
  }
}

export function helperChoiceOf(view: PlayerView, action: HelpedAction): TileChoice {
  const level = action.type === "rebuild" ? ` ${action.level}` : "";
  return {
    id: `${action.type}${level} on ${action.unit}`,
    sentence: `Click the glowing tile of the Human that helps to ${action.type}.`,
    tiles: helperTiles(view, action),
    closedTiles: [],
  };
}
