import type { Page, WebSocket } from "@playwright/test";
import { ROOM_CONNECTION } from "./ROOM_CONNECTION";

export async function nextRoomSocket(page: Page): Promise<WebSocket> {
  return page.waitForEvent("websocket", (socket) => ROOM_CONNECTION.test(socket.url()));
}
