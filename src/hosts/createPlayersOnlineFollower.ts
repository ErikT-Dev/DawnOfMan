import { parsePlayersOnlineMessage } from "../shared/parsePlayersOnlineMessage";
import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import type { FollowPlayersOnline } from "./FollowPlayersOnline";
import { ReconnectingSocket } from "./ReconnectingSocket";
import type { ReconnectingSocketOptions } from "./ReconnectingSocketOptions";

function ignore(): void {
  return undefined;
}

export function createPlayersOnlineFollower(
  options: Omit<ReconnectingSocketOptions, "protocols">,
): FollowPlayersOnline {
  return (token, onPlayers) => {
    const protocols = token === null ? [ROOM_SOCKET_PROTOCOL] : [ROOM_SOCKET_PROTOCOL, token];
    const socket = new ReconnectingSocket(
      { ...options, protocols },
      {
        onOpen: ignore,
        onMessage: (text) => {
          const message = parsePlayersOnlineMessage(text);
          if (message.ok) {
            onPlayers(message.value.players);
          } else if (message.error === "wrong_protocol_version") {
            socket.close();
          }
        },
        onClose: ignore,
      },
    );
    return () => {
      socket.close();
    };
  };
}
