import type { ServerMessage } from "../shared/ServerMessage";

const OPEN = 1;

export function sendMessage(connection: WebSocket, message: ServerMessage): void {
  if (connection.readyState === OPEN) {
    connection.send(JSON.stringify(message));
  }
}
