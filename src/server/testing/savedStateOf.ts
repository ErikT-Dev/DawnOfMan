import { runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { readMatchRow } from "../readMatchRow";
import type { SavedRoomState } from "../SavedRoomState";

export async function savedStateOf(id: string): Promise<SavedRoomState> {
  return runInDurableObject(
    env.ROOMS.getByName(id),
    (instance, { storage }) => readMatchRow(storage.sql).state,
  );
}
