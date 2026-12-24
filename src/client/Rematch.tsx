import { useEffect, useRef, type ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import { EndedRoomPlayers } from "./EndedRoomPlayers";
import styles from "./EndOfMatch.module.css";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { QuestionTimeLeft } from "./QuestionTimeLeft";
import { RematchButtons } from "./RematchButtons";
import { rematchText } from "./rematchText";

type Props = {
  readonly room: RoomView;
  readonly store: GameStore;
  readonly state: GameStoreState;
};

export function Rematch({ room, store, state }: Props): ReactElement {
  const { rematch, connection, clockOffsetMs } = state;
  const place = useRef<HTMLDivElement>(null);
  const endsAt = room.rematchQuestionEndsAt;
  const isAsked = endsAt !== null;
  useEffect(() => {
    if (isAsked) {
      place.current?.scrollIntoView({ block: "nearest" });
    }
  }, [isAsked]);
  return (
    <div ref={place} className={isAsked ? styles["question"] : styles["rematch"]}>
      <p className={styles["text"]} aria-live="polite">
        {rematchText(room, rematch.isCalledOff)}
      </p>
      {endsAt === null ? null : <QuestionTimeLeft endsAt={endsAt} clockOffsetMs={clockOffsetMs} />}
      <RematchButtons
        room={room}
        isBlocked={connection !== "connected" || rematch.sending !== null}
        onSend={(intent) => {
          store.sendRematch(intent);
        }}
      />
      <EndedRoomPlayers room={room} />
    </div>
  );
}
