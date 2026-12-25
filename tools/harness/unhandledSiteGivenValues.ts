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
  "card_row",
  "deck_in_play",
  "decks",
]);
const TIME_WITHOUT_GIVEN = "2026-12-10T12:00:00Z";
const ROOM_STATES = new Set(["waiting", "running", "ended", "saved"]);

function unhandledInRoom(room: unknown): ReadonlyArray<string> {
  if (!isRecord(room)) {
    return [];
  }
  const { match, state } = room;
  const matchFields = isRecord(match) ? Object.keys(match) : [];
  return [
    ...matchFields
      .filter((field) => !MATCH_FIELDS.has(field))
      .map((field) => `given rooms.match.${field}`),
    ...(typeof state === "string" && !ROOM_STATES.has(state) ? [`given rooms.state ${state}`] : []),
  ];
}

export function unhandledSiteGivenValues(
  given: Readonly<Record<string, unknown>>,
): ReadonlyArray<string> {
  const rooms = given["rooms"];
  const { now = TIME_WITHOUT_GIVEN } = given;
  const roomList: ReadonlyArray<unknown> = Array.isArray(rooms) ? rooms : [];
  return [
    ...new Set(roomList.flatMap(unhandledInRoom)),
    ...(now === TIME_WITHOUT_GIVEN ? [] : ["given now at another time than noon"]),
  ];
}
