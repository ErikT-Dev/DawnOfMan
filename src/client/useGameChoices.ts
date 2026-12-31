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
import { useUnitMapActions } from "./useUnitMapActions";
import { waitingTileChoiceOf } from "./waitingTileChoiceOf";

function moveUnlessMoving(
  view: PlayerView,
  pending: ReadonlyArray<PendingAction>,
  unit: HexKey | null,
): TileChoice | null {
  const isLeaving = pending.some(
    ({ intent }) => intent.type === "move" || intent.type === "start_scouting",
  );
  return isLeaving ? null : moveChoiceOf(view, unit);
}

type Steps = Pick<GameChoices, "send"> & {
  readonly takeStep: (step: TileStep) => void;
};

function stepsOf(
  store: GameStore,
  scoutFrom: (unit: HexKey | null) => void,
  startAction: (action: TileAction | null) => void,
): Steps {
  function send(intent: GameIntent): void {
    store.sendIntent(intent);
    if (intent.type !== "start_scouting") {
      scoutFrom(null);
      startAction(null);
    }
  }
  function takeStep(step: TileStep): void {
    if (step.kind === "send") {
      send(step.intent);
    } else {
      startAction(step.action);
    }
  }
  return { send, takeStep };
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
  const { send, takeStep } = stepsOf(store, scoutFrom, tileAction.start);
  const choice = scouting?.choice ?? asked ?? moveUnlessMoving(view, pending, selectedUnit);
  const isUnitFree = scouting === null && asked === null;
  const isByGame = gamePick !== null && isUnitFree;
  const tileChoosing = useTileChoosing(choice, isByGame, takeStep);
  const mapActions = useUnitMapActions(view, pending, isUnitFree ? selectedUnit : null, send);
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
    mapActions,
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
