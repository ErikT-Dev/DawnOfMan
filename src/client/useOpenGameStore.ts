import { useEffect, useState } from "react";
import type { SessionToken } from "../shared/SessionToken";
import { GameStore } from "./GameStore";
import type { GameScreenParts } from "./GameScreenParts";
import type { LoginWatch } from "./LoginWatch";

export function useOpenGameStore(
  openGameHost: GameScreenParts["openGameHost"],
  roomCode: string,
  token: SessionToken,
  logins: LoginWatch,
): GameStore | null {
  const [store, setStore] = useState<GameStore | null>(null);
  useEffect(() => {
    const host = openGameHost(roomCode, token);
    setStore(new GameStore(host));
    host.subscribe((event) => {
      if (event.type === "login_in_doubt") {
        void logins.checkLogin(token);
      } else if (event.type === "connection" && event.status === "logged_out") {
        void logins.endLogin(token);
      }
    });
    return () => {
      host.close();
    };
  }, [openGameHost, roomCode, token, logins]);
  return store;
}
