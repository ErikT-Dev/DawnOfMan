import { useMemo, type ReactElement } from "react";
import { AccountLinks } from "./AccountLinks";
import { hasMatch } from "./hasMatch";
import { GameScreen } from "./GameScreen";
import type { GameScreenParts } from "./GameScreenParts";
import { gameRoomStepsOf } from "./gameRoomStepsOf";
import type { GameStore } from "./GameStore";
import { LazyEndedMatchRecord } from "./LazyEndedMatchRecord";
import { PausedRoom } from "./PausedRoom";
import { RoomChat } from "./RoomChat";
import { RoomConnectionNotice } from "./RoomConnectionNotice";
import { RoomSteps } from "./RoomSteps";
import { SiteLobby } from "./SiteLobby";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";
import styles from "./SiteScreens.module.css";
import { WaitingRoom } from "./WaitingRoom";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
  readonly gameStore: GameStore | null;
  readonly gameParts: GameScreenParts;
  readonly onReload: () => void;
};

export function SiteScreen(props: Props): ReactElement {
  const { store, state, gameStore, gameParts, onReload } = props;
  const { view, roomPause, isOpening, isSending } = state;
  const steps = useMemo(() => new RoomSteps(store), [store]);
  if (isOpening) {
    return <p className={styles["opening"]}>Opening Dawn of Man.</p>;
  }
  if (roomPause !== null) {
    return <PausedRoom pause={roomPause} onReopen={() => void store.reopenRoom()} />;
  }
  const room = view?.room ?? null;
  if (view !== null && room !== null && hasMatch(room)) {
    return (
      <GameScreen
        store={gameStore}
        isGuest={!view.isRegistered}
        room={room}
        steps={gameRoomStepsOf(steps, room.code, isSending)}
        parts={gameParts}
        matchRecord={
          room.recordId === null ? null : (
            <LazyEndedMatchRecord store={store} recordId={room.recordId} onReload={onReload} />
          )
        }
        onReload={onReload}
      />
    );
  }
  if (view !== null && room !== null) {
    return (
      <>
        {gameStore === null ? null : <RoomConnectionNotice store={gameStore} onReload={onReload} />}
        <WaitingRoom
          room={room}
          savedGame={view.savedGames.find(({ code }) => code === room.code) ?? null}
          clockOffsetMs={state.roomClockOffsetMs}
          accountLinks={<AccountLinks view={view} />}
          isSending={isSending}
          onAccept={() => void steps.acceptStart()}
          onDecline={() => void steps.declineStart(room.code)}
          onLeave={() => void steps.leave(room.code)}
          onChangeSize={(size) => void steps.changeSize(room.code, size)}
          chat={
            gameStore === null ? null : (
              <RoomChat
                chat={gameStore.chat}
                players={room.players}
                surface="plain"
                closeButton={null}
              />
            )
          }
        />
      </>
    );
  }
  return <SiteLobby store={store} state={state} steps={steps} />;
}
