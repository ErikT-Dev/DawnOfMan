import { sha256Hex } from "./sha256Hex";

const RECORD_ID_LENGTH = 32;

export async function matchRecordIdOf(roomId: string, startedAt: number): Promise<string> {
  const digest = await sha256Hex(`${roomId}:${String(startedAt)}`);
  return digest.slice(0, RECORD_ID_LENGTH);
}
