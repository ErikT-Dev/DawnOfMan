import { useEffect, useState } from "react";
import type { SessionToken } from "../shared/SessionToken";
import { GameStore } from "./GameStore";
import type { GameScreenParts } from "./GameScreenParts";

export function useOpenGameStore(
  openGameHost: GameScreenParts["openGameHost"],
  roomCode: string,
  token: SessionToken,
): GameStore | null {
  const [store, setStore] = useState<GameStore | null>(null);
  useEffect(() => {
    const host = openGameHost(roomCode, token);
    setStore(new GameStore(host));
    return () => {
      host.close();
    };
  }, [openGameHost, roomCode, token]);
  return store;
}
