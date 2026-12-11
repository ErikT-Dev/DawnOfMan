import * as v from "valibot";
import { ROOM_SIZES } from "../shared/ROOM_SIZES";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { readStoredJson } from "./readStoredJson";
import type { StoredRoom } from "./StoredRoom";

const PLACES_SCHEMA = v.array(v.object({ account: ACCOUNT_ID_SCHEMA, username: v.string() }));
const ACCEPTED_SCHEMA = v.array(ACCOUNT_ID_SCHEMA);

export const ROOM_ROW_SCHEMA: v.GenericSchema<unknown, StoredRoom> = v.object({
  id: v.string(),
  code: v.string(),
  size: v.picklist(ROOM_SIZES),
  isPublic: v.pipe(
    v.number(),
    v.transform((isPublic) => isPublic === 1),
  ),
  state: v.picklist(["waiting", "running"]),
  players: v.pipe(
    v.string(),
    v.transform((players) => readStoredJson(players, PLACES_SCHEMA)),
  ),
  accepted: v.pipe(
    v.string(),
    v.transform((accepted) => readStoredJson(accepted, ACCEPTED_SCHEMA)),
  ),
});
