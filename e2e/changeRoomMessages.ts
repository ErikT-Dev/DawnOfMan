import type { Page } from "@playwright/test";

const ROOM_CONNECTION = /\/api\/rooms\/[^/]+\/connect$/u;

export async function changeRoomMessages(
  page: Page,
  change: (message: unknown) => unknown,
): Promise<void> {
  await page.routeWebSocket(ROOM_CONNECTION, (socket) => {
    const server = socket.connectToServer();
    server.onMessage((message) => {
      socket.send(
        typeof message === "string" ? JSON.stringify(change(JSON.parse(message))) : message,
      );
    });
  });
  await page.reload();
}
