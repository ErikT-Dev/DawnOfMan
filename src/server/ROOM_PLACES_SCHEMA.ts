import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "../shared/PLAYER_ICON_SCHEMA";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { PLAYER_ICON_WITHOUT_CHOICE } from "./PLAYER_ICON_WITHOUT_CHOICE";
import { readStoredJson } from "./readStoredJson";
import type { RoomPlace } from "./RoomPlace";

const PLACES_SCHEMA = v.array(
  v.object({
    account: ACCOUNT_ID_SCHEMA,
    username: v.string(),
    icon: v.optional(PLAYER_ICON_SCHEMA, PLAYER_ICON_WITHOUT_CHOICE),
  }),
);

export const ROOM_PLACES_SCHEMA: v.GenericSchema<unknown, ReadonlyArray<RoomPlace>> = v.pipe(
  v.string(),
  v.transform((places) => readStoredJson(places, PLACES_SCHEMA)),
);
