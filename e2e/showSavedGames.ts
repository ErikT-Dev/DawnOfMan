import type { Page } from "@playwright/test";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import type { SavedGameView } from "../src/shared/SavedGameView";

export async function showSavedGames(
  page: Page,
  games: ReadonlyArray<SavedGameView>,
): Promise<void> {
  await page.routeWebSocket(/players-online/u, (socket) => {
    const server = socket.connectToServer();
    server.onMessage((message) => {
      socket.send(message);
      socket.send(
        JSON.stringify({ type: "saved_games", protocolVersion: PROTOCOL_VERSION, games }),
      );
    });
  });
}
