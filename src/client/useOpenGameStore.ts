import { useEffect, useState } from "react";
import type { RoomView } from "../shared/RoomView";
import type { SessionToken } from "../shared/SessionToken";
import { GameStore } from "./GameStore";
import type { GameScreenParts } from "./GameScreenParts";
import type { RoomWatch } from "./RoomWatch";
import { tellRoomWatch } from "./tellRoomWatch";

export function useOpenGameStore(
  openGameHost: GameScreenParts["openGameHost"],
  room: RoomView | null | undefined,
  token: SessionToken | null,
  watch: RoomWatch,
): GameStore | null {
  const [store, setStore] = useState<GameStore | null>(null);
  const roomCode = room?.code ?? null;
  useEffect(() => {
    if (roomCode === null || token === null) {
      return undefined;
    }
    const host = openGameHost(roomCode, token);
    setStore(new GameStore(host));
    host.subscribe((event) => {
      tellRoomWatch(watch, event, { code: roomCode, token });
    });
    return () => {
      host.close();
      setStore(null);
    };
  }, [openGameHost, roomCode, token, watch]);
  return store;
}
