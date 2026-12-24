import { Suspense, type ReactElement, type ReactNode } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerView } from "../shared/PlayerView";
import type { RoomView } from "../shared/RoomView";
import { AskedRematch } from "./AskedRematch";
import { BottomBar } from "./BottomBar";
import type { GameChoices } from "./GameChoices";
import { GameMessages } from "./GameMessages";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { GameSidePanel } from "./GameSidePanel";
import { OpenGameWindow } from "./OpenGameWindow";
import { SelectedHexPanel } from "./SelectedHexPanel";
import { TribesPanel } from "./TribesPanel";
import { TurnBar } from "./TurnBar";
import { useGameChoices } from "./useGameChoices";
import { useGameWindow } from "./useGameWindow";
import { useScreenScale } from "./useScreenScale";
import { useShownTribe } from "./useShownTribe";

type Props = {
  readonly store: GameStore;
  readonly view: PlayerView;
  readonly state: GameStoreState;
  readonly isGuest: boolean;
  readonly room: RoomView;
  readonly isLeaving: boolean;
  readonly onLeave: () => void;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly parts: GameScreenParts;
  readonly isChatOpen: boolean;
  readonly chat: ReactNode;
};

function shownHex(view: PlayerView, choices: GameChoices): GameChoices["selected"] {
  const isChoosing = view.winners !== null || view.waitingChoice?.by === view.seat;
  return isChoosing || choices.scoutPlan !== null ? null : choices.selected;
}

export function GameBoard(props: Props): ReactElement {
  const { store, view, state, room, players, playerIcons, parts, isChatOpen, chat } = props;
  const choices = useGameChoices(store, view);
  const { shownSeat, showTribe } = useShownTribe(view);
  const { openWindow, toggleWindow, closeWindow } = useGameWindow();
  const scale = useScreenScale();
  const hexAt = shownHex(view, choices);
  const messages = <GameMessages store={store} state={state} />;
  const shared = { view, players, clockOffsetMs: state.clockOffsetMs };
  const screenClass = `${styles["screen"] ?? ""} ${isChatOpen ? (styles["withChat"] ?? "") : ""}`;
  return (
    <section className={screenClass} aria-label="Game">
      <div className={styles["map"]}>
        <Suspense fallback={<p className={styles["notice"]}>Drawing the map.</p>}>
          <parts.GameMap view={view} selected={choices.selected} onChooseHex={choices.chooseHex} />
        </Suspense>
      </div>
      <div className={styles["hud"]} style={{ zoom: scale }}>
        <TurnBar {...shared} openWindow={openWindow} onToggleWindow={toggleWindow} />
        <div className={styles["leftColumn"]}>
          <TribesPanel
            {...shared}
            playerIcons={playerIcons}
            shownSeat={shownSeat}
            onShowBoard={showTribe}
          />
          {hexAt === null ? null : (
            <SelectedHexPanel view={view} at={hexAt} players={players} onSend={choices.send} />
          )}
        </div>
        <GameSidePanel
          {...props}
          shownSeat={shownSeat}
          isWindowOpen={openWindow !== null}
          messages={messages}
          onSend={choices.send}
        />
        <BottomBar
          {...shared}
          choices={choices}
          openWindow={openWindow}
          onToggleWindow={toggleWindow}
        />
        {chat}
        {openWindow === null ? null : (
          <OpenGameWindow
            view={view}
            window={openWindow}
            isGuest={props.isGuest}
            onSend={choices.send}
            onClose={closeWindow}
          >
            {messages}
            <AskedRematch room={room} store={store} state={state} />
          </OpenGameWindow>
        )}
      </div>
    </section>
  );
}
