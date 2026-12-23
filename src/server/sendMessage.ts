import type { ServerMessage } from "../shared/ServerMessage";
import { isOpen } from "./isOpen";

export function sendMessage(connection: WebSocket, message: ServerMessage): void {
  if (isOpen(connection)) {
    connection.send(JSON.stringify(message));
  }
}
