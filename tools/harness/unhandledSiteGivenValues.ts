import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";

const MATCH_FIELDS = new Set([
  "players",
  "seed",
  "round",
  "turn",
  "hexes",
  "tribes",
  "clock",
  "pending",
  "away",
]);
const ROOM_STATES = new Set(["waiting", "running", "ended", "saved"]);

function unhandledInRoom(room: unknown): ReadonlyArray<string> {
  if (!isRecord(room)) {
    return [];
  }
  const { chat, match, state } = room;
  const matchFields = isRecord(match) ? Object.keys(match) : [];
  return [
    ...matchFields
      .filter((field) => !MATCH_FIELDS.has(field))
      .map((field) => `given rooms.match.${field}`),
    ...(chat !== undefined && state === "saved" ? ["given rooms.chat of a saved game"] : []),
    ...(typeof state === "string" && !ROOM_STATES.has(state) ? [`given rooms.state ${state}`] : []),
  ];
}

export function unhandledSiteGivenValues(
  given: Readonly<Record<string, unknown>>,
): ReadonlyArray<string> {
  const rooms = given["rooms"];
  const roomList: ReadonlyArray<unknown> = Array.isArray(rooms) ? rooms : [];
  return [...new Set(roomList.flatMap(unhandledInRoom))];
}
