import type * as v from "valibot";
import type { TestHarness } from "wrangler";
import { CREATE_CHAT_TABLES } from "../../src/server/CREATE_CHAT_TABLES.ts";
import type { CHAT_SCHEMA } from "./CHAT_SCHEMA.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { roomStorageOf } from "./roomStorageOf.ts";

const MS_BETWEEN_MESSAGES = 2000;

const WRITE_CHAT = `INSERT INTO chat_messages (account, action_id, text, sent_at)
SELECT value ->> 'account', 'given-' || key, value ->> 'text', ?2 + key * ?3 FROM json_each(?1) ORDER BY key`;

export async function seedChat(
  server: TestHarness,
  code: string,
  chat: v.InferOutput<typeof CHAT_SCHEMA>,
): Promise<void> {
  if (chat.length === 0) {
    return;
  }
  const [room] = await readRoomRows(server, "code = ?1", code);
  const messages = chat.map(({ from, text }) => ({
    account: room?.players.find(({ username }) => username === from)?.account,
    text,
  }));
  if (room === undefined || messages.some(({ account }) => account === undefined)) {
    throw new Error(`the chat of ${code} in given is from players who are not in the room`);
  }
  const storage = await roomStorageOf(server, room.id);
  await storage.exec(CREATE_CHAT_TABLES);
  await storage.exec(
    WRITE_CHAT,
    JSON.stringify(messages),
    Date.now() - messages.length * MS_BETWEEN_MESSAGES,
    MS_BETWEEN_MESSAGES,
  );
}
