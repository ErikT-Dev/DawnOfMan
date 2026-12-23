import type { TestHarness } from "wrangler";
import type { GivenAccount } from "./GivenAccount.ts";
import { queryRows } from "./queryRows.ts";

const NOTE_SAVED_GAME = `INSERT INTO unfinished_matches (account_id, room_id)
SELECT accounts.id, rooms.id FROM accounts, rooms
WHERE accounts.username = ?1 AND rooms.code = ?2 RETURNING room_id`;

export async function seedSavedGames(
  server: TestHarness,
  { name, saved_games: codes }: GivenAccount,
): Promise<void> {
  for (const code of codes) {
    const noted = await queryRows(server, NOTE_SAVED_GAME, name, code);
    if (noted.length !== 1) {
      throw new Error(`the saved game ${code} of ${name} has no room in given`);
    }
  }
}
