import { MAINTENANCE_CODE } from "../shared/MAINTENANCE_CODE";
import type { SiteListMessage } from "../shared/SiteListMessage";
import { parseSiteListMessage } from "../shared/parseSiteListMessage";
import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import type { FollowSiteLists } from "./FollowSiteLists";
import { ReconnectingSocket } from "./ReconnectingSocket";
import type { ReconnectingSocketOptions } from "./ReconnectingSocketOptions";
import type { SiteListListeners } from "./SiteListListeners";

function ignore(): void {
  return undefined;
}

function passOn(message: SiteListMessage, listeners: SiteListListeners): void {
  switch (message.type) {
    case "players_online":
      listeners.onPlayers(message.players);
      return;
    case "public_rooms":
      listeners.onPublicRooms(message.rooms);
      return;
    case "saved_games":
      listeners.onSavedGames(message.games);
  }
}

export function createSiteListsFollower(
  options: Omit<ReconnectingSocketOptions, "protocols">,
): FollowSiteLists {
  return (token, listeners) => {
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
          } else {
            passOn(message.value, listeners);
          }
        },
        onClose: ({ code }) => {
          if (code === MAINTENANCE_CODE) {
            socket.close();
            listeners.onMaintenance();
          }
        },
      },
    );
    return () => {
      socket.close();
    };
  };
}
