import * as v from "valibot";
import { ROOM_SIZES } from "../shared/ROOM_SIZES";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { readStoredJson } from "./readStoredJson";
import { ROOM_PLACES_SCHEMA } from "./ROOM_PLACES_SCHEMA";
import type { StoredRoom } from "./StoredRoom";

const ROOM_SIZE_SCHEMA = v.union([
  v.picklist(ROOM_SIZES),
  v.pipe(
    v.literal(1),
    v.transform(() => 2 as const),
  ),
]);

const FLAG_SCHEMA = v.pipe(
  v.number(),
  v.transform((flag) => flag === 1),
);

const ACCEPTED_SCHEMA = v.array(ACCOUNT_ID_SCHEMA);

export const ROOM_ROW_SCHEMA: v.GenericSchema<unknown, StoredRoom> = v.object({
  id: v.string(),
  code: v.string(),
  size: ROOM_SIZE_SCHEMA,
  isPublic: FLAG_SCHEMA,
  state: v.picklist(["waiting", "running", "ended", "saved"]),
  players: ROOM_PLACES_SCHEMA,
  accepted: v.pipe(
    v.string(),
    v.transform((accepted) => readStoredJson(accepted, ACCEPTED_SCHEMA)),
  ),
  matchPlayers: v.nullable(ROOM_PLACES_SCHEMA),
  askedAt: v.nullable(v.number()),
  endedAt: v.nullable(v.number()),
  closedAt: v.nullable(v.number()),
  recordId: v.nullable(v.string()),
  isHeldBack: FLAG_SCHEMA,
});
