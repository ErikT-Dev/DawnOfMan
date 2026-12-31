import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { GameChoices } from "./GameChoices";
import type { GameStore } from "./GameStore";
import { hexClicksOf } from "./hexClicksOf";
import { moveChoiceOf } from "./moveChoiceOf";
import type { PendingAction } from "./PendingAction";
import { tilesInViewOf } from "./tilesInViewOf";
import type { TileAction } from "./TileAction";
import type { TileChoice } from "./TileChoice";
import type { TileCover } from "./TileCover";
import type { TileStep } from "./TileStep";
import { useEscapeKey } from "./useEscapeKey";
import { useListedTile } from "./useListedTile";
import { useRepeatedClick } from "./useRepeatedClick";
import { useScouting } from "./useScouting";
import { useSelectedHex } from "./useSelectedHex";
import { useTileAction } from "./useTileAction";
import { useTileChoosing } from "./useTileChoosing";
import { waitingTileChoiceOf } from "./waitingTileChoiceOf";

function moveUnlessMoving(
  view: PlayerView,
  pending: ReadonlyArray<PendingAction>,
  unit: HexKey | null,
): TileChoice | null {
  const isMoving = pending.some(({ intent }) => intent.type === "move");
  return isMoving ? null : moveChoiceOf(view, unit);
}

export function useGameChoices(
  store: GameStore,
  view: PlayerView,
  pending: ReadonlyArray<PendingAction>,
  cover: TileCover,
): GameChoices {
  const { selected, selectedUnit, gamePick, openTile } = useSelectedHex(view, cover);
  const { scouting, scoutFrom } = useScouting(view, pending);
  const tileAction = useTileAction(view);
  const isChoosingForAction = tileAction.choice !== null;
  const asked = waitingTileChoiceOf(view, pending) ?? tileAction.choice;
  function send(intent: GameIntent): void {
    store.sendIntent(intent);
    if (intent.type !== "start_scouting") {
      scoutFrom(null);
      tileAction.start(null);
    }
  }
  function takeStep(step: TileStep): void {
    if (step.kind === "send") {
      send(step.intent);
    } else {
      tileAction.start(step.action);
    }
  }
  const choice = scouting?.choice ?? asked ?? moveUnlessMoving(view, pending, selectedUnit);
  const isByGame = gamePick !== null && scouting === null && asked === null;
  const tileChoosing = useTileChoosing(choice, isByGame, takeStep);
  function chooseTileFor(action: TileAction | null): void {
    tileChoosing.letGo();
    tileAction.start(action);
  }
  useEscapeKey(isChoosingForAction ? chooseTileFor.bind(null, null) : null);
  function select(at: HexKey | null): void {
    chooseTileFor(null);
    openTile(at);
  }
  const listed = useListedTile(view, tilesInViewOf(scouting, asked), gamePick);
  const isRepeatedClick = useRepeatedClick();
  const clicked = { view, isRepeatedClick, selected, scouting, isChoosingForAction, tileChoosing };
  const { chooseHex, selectListed } = hexClicksOf({ ...clicked, select, show: listed.show });
  const shownAsSelected = scouting?.unit ?? selected;
  return {
    selected: shownAsSelected,
    scouting,
    isChoosingForAction,
    tileChoosing,
    tilesInView: listed.tilesInView,
    pointed: listed.pointed,
    chooseHex,
    tileList: { selected: shownAsSelected, onPoint: listed.point, onSelect: selectListed },
    send,
    startScout: () => {
      chooseTileFor(null);
      scoutFrom(selectedUnit);
    },
    cancelScout: scoutFrom.bind(null, null),
    chooseTileFor,
  };
}
