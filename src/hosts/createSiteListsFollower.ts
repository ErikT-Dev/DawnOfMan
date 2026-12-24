import { parseSiteListMessage } from "../shared/parseSiteListMessage";
import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import type { FollowSiteLists } from "./FollowSiteLists";
import { ReconnectingSocket } from "./ReconnectingSocket";
import type { ReconnectingSocketOptions } from "./ReconnectingSocketOptions";

function ignore(): void {
  return undefined;
}

export function createSiteListsFollower(
  options: Omit<ReconnectingSocketOptions, "protocols">,
): FollowSiteLists {
  return (token, { onPlayers, onPublicRooms }) => {
    const protocols = token === null ? [ROOM_SOCKET_PROTOCOL] : [ROOM_SOCKET_PROTOCOL, token];
    const socket = new ReconnectingSocket(
      { ...options, protocols },
      {
        onOpen: ignore,
        onMessage: (text) => {
          const message = parseSiteListMessage(text);
          if (!message.ok) {
            if (message.error === "wrong_protocol_version") {
              socket.close();
            }
          } else if (message.value.type === "players_online") {
            onPlayers(message.value.players);
          } else {
            onPublicRooms(message.value.rooms);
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
