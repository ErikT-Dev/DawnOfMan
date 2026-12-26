import { useState, type ReactElement, type ReactNode } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerView } from "../shared/PlayerView";
import type { RoomView } from "../shared/RoomView";
import { AskedRematch } from "./AskedRematch";
import { BottomBar } from "./BottomBar";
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
  readonly chat: ReactNode;
};

function shownHex(choices: GameChoices): GameChoices["selected"] {
  return choices.scouting === null && !choices.isChoosingForAction ? choices.selected : null;
}

function mapChoicesOf(choices: GameChoices): Omit<GameMapProps, "view" | "selectedHexPicture"> {
  const { selected, tileChoosing, tilesInView, pointed, chooseHex } = choices;
  return { selected, tileChoosing, tilesInView, pointed, onChooseHex: chooseHex };
}

export function GameBoard(props: Props): ReactElement {
  const { store, view, state, room, players, steps, isChatOpen, chat } = props;
  const choices = useGameChoices(store, view, state.pending);
  const { shownSeat, showTribe } = useShownTribe(view);
  const { openWindow, toggleWindow, closeWindow } = useGameWindow(view, props.matchRecord !== null);
  const [hexPicture, setHexPicture] = useState<HTMLCanvasElement | null>(null);
  const messages = <GameMessages store={store} state={state} />;
  const vote = isStillPlaying(view) ? (
    <OpenCloseVote room={room} clockOffsetMs={state.clockOffsetMs} steps={steps} />
  ) : null;
  const shared = { view, players, clockOffsetMs: state.clockOffsetMs };
  const acts = { onSend: choices.send, onChooseTile: choices.chooseTileFor };
  const windows = { openWindow, onToggleWindow: toggleWindow };
  const screenClass = `${styles["screen"] ?? ""} ${isChatOpen ? (styles["withChat"] ?? "") : ""}`;
  return (
    <section className={screenClass} aria-label="Game">
      <GameMapPlace
        parts={props.parts}
        view={view}
        selectedHexPicture={hexPicture}
        {...mapChoicesOf(choices)}
      />
      <GameHud choices={choices}>
        <TurnBar {...shared} {...windows} />
        <GameLeftColumn
          {...shared}
          matchPlayers={room.matchPlayers}
          shownSeat={shownSeat}
          onShowBoard={showTribe}
          hexAt={shownHex(choices)}
          hexPictureRef={setHexPicture}
          {...acts}
        />
        <GameSidePanel
          {...props}
          shownSeat={shownSeat}
          isWindowOpen={openWindow !== null}
          messages={messages}
          vote={vote}
          tileList={choices.tileList}
          {...acts}
          onOpenWindow={toggleWindow}
        />
        <BottomBar {...shared} {...windows} choices={choices} />
        {chat}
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
      </GameHud>
    </section>
  );
}
