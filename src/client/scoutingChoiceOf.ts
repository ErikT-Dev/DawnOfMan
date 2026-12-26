import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { ScoutingView } from "../shared/ScoutingView";
import { closedTileText } from "./closedTileText";
import { faceDownNeighbours } from "./faceDownNeighbours";
import { goldTile } from "./goldTile";
import { isFreeToAct } from "./isFreeToAct";
import { landAt } from "./landAt";
import { myUnits } from "./myUnits";
import type { ScoutingChoice } from "./ScoutingChoice";
import { scoutingStepsOf } from "./scoutingStepsOf";
import type { TileToChoose } from "./TileToChoose";

function uncoverTile(
  at: HexKey,
  intent: Extract<GameIntent, { readonly type: "start_scouting" | "uncover" }>,
): TileToChoose {
  return goldTile(at, { label: "Uncover", action: null }, intent);
}

function tilesOf({ unit, canUncover, canEnter }: ScoutingView): ReadonlyArray<TileToChoose> {
  if (canUncover.length > 0) {
    return canUncover.map((at) => uncoverTile(at, { type: "uncover", at }));
  }
  const moves = canEnter.map((at) =>
    goldTile(at, { label: "Move here", action: "Move" }, { type: "finish_scouting", moveTo: at }),
  );
  const stay: TileToChoose = {
    at: unit,
    label: "Stay here",
    action: "Stay",
    tone: "pale",
    step: { kind: "send", intent: { type: "finish_scouting" } },
  };
  return [...moves, stay];
}

function sentenceOf(view: PlayerView, scouting: ScoutingView, unitName: string): string {
  const last = scouting.opened.at(-1);
  const found = last === undefined ? "" : `You found ${landAt(view, last)}. `;
  if (scouting.canUncover.length > 0) {
    return `${found}Now click one more glowing tile next to your ${unitName}.`;
  }
  if (scouting.canEnter.length > 0) {
    return `${found}Click a tile you uncovered to move there, or stay where you are.`;
  }
  const tiles = scouting.opened.length === 1 ? "that tile" : "the tiles you uncovered";
  return `${found}Your ${unitName} cannot enter ${tiles} now, so click “Stay here”.`;
}

function startChoice(view: PlayerView, unit: HexKey, unitName: string): ScoutingChoice {
  const fog = faceDownNeighbours(view, unit);
  return {
    unit,
    steps: scoutingStepsOf(0, Math.min(fog.length, view.own.hexesPerScouting)),
    choice: {
      id: `scout ${unit}`,
      sentence: `Click one of the glowing tiles next to your ${unitName}.`,
      tiles: fog.map((at) => uncoverTile(at, { type: "start_scouting", unit, at })),
      closedTiles: [],
    },
    canCancel: true,
  };
}

function goOnChoice(view: PlayerView, scouting: ScoutingView, unitName: string): ScoutingChoice {
  const { unit, opened, canUncover, cannotEnter } = scouting;
  const toOpen = Math.min(canUncover.length, view.own.hexesPerScouting - opened.length);
  return {
    unit,
    steps: scoutingStepsOf(opened.length, toOpen),
    choice: {
      id: `scout ${unit} ${String(opened.length)}`,
      sentence: sentenceOf(view, scouting, unitName),
      tiles: tilesOf(scouting),
      closedTiles: cannotEnter.map((tile) => ({ at: tile.at, label: closedTileText(view, tile) })),
    },
    canCancel: false,
  };
}

export function scoutingChoiceOf(
  view: PlayerView,
  scoutFrom: HexKey | null,
): ScoutingChoice | null {
  const { scouting } = view.own;
  const at = scouting?.unit ?? scoutFrom;
  const unit = myUnits(view).find((candidate) => candidate.at === at);
  if (unit === undefined) {
    return null;
  }
  if (scouting !== null) {
    return goOnChoice(view, scouting, unit.kind);
  }
  return isFreeToAct(view) ? startChoice(view, unit.at, unit.kind) : null;
}
