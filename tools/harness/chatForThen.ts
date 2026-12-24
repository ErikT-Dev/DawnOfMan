import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { CREATE_CHAT_TABLE } from "../../src/server/CREATE_CHAT_TABLE.ts";
import type { CHAT_SCHEMA } from "./CHAT_SCHEMA.ts";
import { queryRows } from "./queryRows.ts";
import { roomStorageOf } from "./roomStorageOf.ts";

const MESSAGES_SCHEMA = v.array(v.object({ account: v.string(), text: v.string() }));
const NAMES_SCHEMA = v.array(v.object({ id: v.string(), username: v.string() }));

export async function chatForThen(
  server: TestHarness,
  roomId: string,
): Promise<v.InferOutput<typeof CHAT_SCHEMA>> {
  const storage = await roomStorageOf(server, roomId);
  await storage.exec(CREATE_CHAT_TABLE);
  const messages = v.parse(
    MESSAGES_SCHEMA,
    await storage.exec("SELECT account, text FROM chat_messages ORDER BY position"),
  );
  const names = v.parse(NAMES_SCHEMA, await queryRows(server, "SELECT id, username FROM accounts"));
  return messages.map(({ account, text }) => ({
    from: names.find(({ id }) => id === account)?.username ?? account,
    text,
  }));
}
