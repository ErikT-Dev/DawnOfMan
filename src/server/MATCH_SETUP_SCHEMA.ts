import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { MatchSetup } from "./MatchSetup";
import { SEAT_SCHEMA } from "./SEAT_SCHEMA";

export const MATCH_SETUP_SCHEMA: v.GenericSchema<unknown, MatchSetup> = v.object({
  seats: v.array(v.object({ seat: SEAT_SCHEMA, account: ACCOUNT_ID_SCHEMA })),
  startedAt: v.number(),
  clockScale: v.number(),
  migratedFrom: v.exactOptional(v.number()),
});
