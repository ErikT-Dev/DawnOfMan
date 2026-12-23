import type { RoomSocket } from "./RoomSocket";
import type { RoomSocketHandlers } from "./RoomSocketHandlers";

export function openBrowserRoomSocket(
  url: string,
  protocols: ReadonlyArray<string>,
  handlers: RoomSocketHandlers,
): RoomSocket {
  const socket = new WebSocket(url, [...protocols]);
  socket.addEventListener("open", handlers.onOpen);
  socket.addEventListener("message", (event: MessageEvent<unknown>) => {
    if (typeof event.data === "string") {
      handlers.onMessage(event.data);
    }
  });
  socket.addEventListener("close", ({ code }) => {
    handlers.onClose(code);
  });
  return {
    send: (text) => {
      socket.send(text);
    },
    close: () => {
      socket.close();
    },
  };
}
