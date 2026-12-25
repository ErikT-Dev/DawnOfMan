import { PROTOCOL_VERSION } from "../../shared/PROTOCOL_VERSION";
import type { RoomTab } from "./RoomTab";

export function roomTabOf(socket: WebSocket, token: string): RoomTab {
  let received: ReadonlyArray<unknown> = [];
  socket.addEventListener("message", (event) => {
    received = [...received, JSON.parse(String(event.data))];
  });
  const closed = new Promise<number>((resolve) => {
    socket.addEventListener("close", (event) => {
      resolve(event.code);
    });
  });
  return {
    get received() {
      return received;
    },
    send: (message) => {
      socket.send(JSON.stringify({ protocolVersion: PROTOCOL_VERSION, token, ...message }));
    },
    closed,
    close: () => {
      socket.close(1000, "done");
    },
  };
}
