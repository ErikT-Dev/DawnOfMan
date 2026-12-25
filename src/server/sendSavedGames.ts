import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SavedGamesMessage } from "../shared/SavedGamesMessage";
import type { AccountId } from "../shared/AccountId";
import { findSavedGames } from "./findSavedGames";
import { isOpen } from "./isOpen";

export async function sendSavedGames(
  db: D1Database,
  account: AccountId,
  ownConnections: ReadonlyArray<WebSocket>,
): Promise<void> {
  if (ownConnections.length === 0) {
    return;
  }
  try {
    const message: SavedGamesMessage = {
      type: "saved_games",
      protocolVersion: PROTOCOL_VERSION,
      games: await findSavedGames(db, account),
    };
    const text = JSON.stringify(message);
    for (const connection of ownConnections.filter(isOpen)) {
      connection.send(text);
    }
  } catch (error) {
    console.error("A player's saved games could not be sent.", error);
  }
}
