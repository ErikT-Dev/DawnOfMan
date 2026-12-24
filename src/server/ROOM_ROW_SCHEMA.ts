import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "../shared/PLAYER_ICON_SCHEMA";
import { ROOM_SIZES } from "../shared/ROOM_SIZES";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { PLAYER_ICON_WITHOUT_CHOICE } from "./PLAYER_ICON_WITHOUT_CHOICE";
import { readStoredJson } from "./readStoredJson";
import type { StoredRoom } from "./StoredRoom";

const PLACES_SCHEMA = v.array(
  v.object({
    account: ACCOUNT_ID_SCHEMA,
    username: v.string(),
    icon: v.optional(PLAYER_ICON_SCHEMA, PLAYER_ICON_WITHOUT_CHOICE),
  }),
);
const ACCEPTED_SCHEMA = v.array(ACCOUNT_ID_SCHEMA);

export const ROOM_ROW_SCHEMA: v.GenericSchema<unknown, StoredRoom> = v.object({
  id: v.string(),
  code: v.string(),
  size: v.picklist(ROOM_SIZES),
  isPublic: v.pipe(
    v.number(),
    v.transform((isPublic) => isPublic === 1),
  ),
  state: v.picklist(["waiting", "running", "ended", "saved"]),
  players: v.pipe(
    v.string(),
    v.transform((players) => readStoredJson(players, PLACES_SCHEMA)),
  ),
  accepted: v.pipe(
    v.string(),
    v.transform((accepted) => readStoredJson(accepted, ACCEPTED_SCHEMA)),
  ),
  matchPlayers: v.nullable(
    v.pipe(
      v.string(),
      v.transform((players) => readStoredJson(players, PLACES_SCHEMA)),
    ),
  ),
  askedAt: v.nullable(v.number()),
  endedAt: v.nullable(v.number()),
  closedAt: v.nullable(v.number()),
});
