import { useState, type ReactElement, type ReactNode } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerView } from "../shared/PlayerView";
import type { RoomView } from "../shared/RoomView";
import { AskedRematch } from "./AskedRematch";
import { BottomBar } from "./BottomBar";
import { ForageQuestion } from "./ForageQuestion";
import type { GameChoices } from "./GameChoices";
import { GameHud } from "./GameHud";
import { GameLeftColumn } from "./GameLeftColumn";
import type { GameMapProps } from "./GameMapProps";
import { GameMapPlace } from "./GameMapPlace";
import { GameMessages } from "./GameMessages";
import type { GameRoomSteps } from "./GameRoomSteps";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { GameSidePanel } from "./GameSidePanel";
import { isStillPlaying } from "./isStillPlaying";
import { OpenCloseVote } from "./OpenCloseVote";
import { OpenGameWindow } from "./OpenGameWindow";
import { TurnBar } from "./TurnBar";
import { useGameChoices } from "./useGameChoices";
import { useGameWindow } from "./useGameWindow";
import { useLitTiles } from "./useLitTiles";
import { usePlaceUnderTribes } from "./usePlaceUnderTribes";
import { useShownTribe } from "./useShownTribe";

type Props = {
  readonly store: GameStore;
  readonly view: PlayerView;
  readonly state: GameStoreState;
  readonly isGuest: boolean;
  readonly room: RoomView;
  readonly steps: GameRoomSteps;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly parts: GameScreenParts;
  readonly matchRecord: ReactNode;
  readonly isChatOpen: boolean;
  readonly onCloseChat: () => void;
  readonly chat: ReactNode;
};

type DrawnGame = Pick<GameMapProps, "view" | "selectedHexPicture"> & {
  readonly choices: GameChoices;
  readonly found: GameMapProps["foundTiles"];
};

function mapPropsOf({ choices, found, ...drawn }: DrawnGame): GameMapProps {
  const { selected, tileChoosing, mapActions, tilesInView, pointed, chooseHex } = choices;
  const foundTiles = choices.scouting === null ? found : null;
  const tiles = { selected, tileChoosing, mapActions, tilesInView, pointed, foundTiles };
  return { ...drawn, ...tiles, onChooseHex: chooseHex };
}

export function GameBoard(props: Props): ReactElement {
  const { store, view, state, room, players, steps } = props;
  const place = usePlaceUnderTribes(props.parts.findPanelMemory, props);
  const choices = useGameChoices(store, view, state.pending, place);
  const { foundTiles, tileSearch, tileBonusChoice } = useLitTiles(view);
  const { shownSeat, showTribe } = useShownTribe(view);
  const { openWindow, toggleWindow, closeWindow } = useGameWindow(view, props.matchRecord !== null);
  const [hexPicture, setHexPicture] = useState<HTMLCanvasElement | null>(null);
  const drawn = { view, choices, found: foundTiles, selectedHexPicture: hexPicture };
  const messages = <GameMessages store={store} state={state} />;
  const vote = isStillPlaying(view) ? (
    <OpenCloseVote room={room} clockOffsetMs={state.clockOffsetMs} steps={steps} />
  ) : null;
  const shared = { view, players, clockOffsetMs: state.clockOffsetMs };
  const acts = { onSend: choices.send, onChooseTile: choices.chooseTileFor };
  const windows = { openWindow, onToggleWindow: toggleWindow };
  return (
    <section className={styles["screen"]} aria-label="Game">
      <GameMapPlace parts={props.parts} {...mapPropsOf(drawn)} />
      <GameHud choices={choices}>
        <TurnBar {...shared} {...windows} />
        <GameLeftColumn
          {...shared}
          matchPlayers={room.matchPlayers}
          shownSeat={shownSeat}
          onShowBoard={showTribe}
          choices={choices}
          place={place}
          tileSearch={tileSearch}
          chat={props.chat}
          hexPictureRef={setHexPicture}
        />
        <GameSidePanel
          {...props}
          shownSeat={shownSeat}
          isWindowOpen={openWindow !== null}
          messages={messages}
          vote={vote}
          tileList={choices.tileList}
          tileBonusChoice={tileBonusChoice}
          {...acts}
          onOpenWindow={toggleWindow}
        />
        <BottomBar {...shared} {...windows} choices={choices} store={store} state={state} />
        <OpenGameWindow
          {...props}
          window={openWindow}
          {...acts}
          onOpen={toggleWindow}
          onClose={closeWindow}
        >
          {messages}
          {vote}
          <AskedRematch room={room} store={store} state={state} />
        </OpenGameWindow>
        <ForageQuestion view={view} mapActions={choices.mapActions} />
      </GameHud>
    </section>
  );
}
