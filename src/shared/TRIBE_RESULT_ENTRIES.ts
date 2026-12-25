import * as v from "valibot";
import { SEATS } from "./SEATS";

export const TRIBE_RESULT_ENTRIES = {
  seat: v.picklist(SEATS),
  result: v.picklist(["won", "lost", "left"]),
  leftInRound: v.nullable(v.number()),
  place: v.number(),
  victoryPoints: v.number(),
  endPoints: v.object({
    leader: v.number(),
    settlements: v.number(),
    villages: v.number(),
    cities: v.number(),
    domestications: v.number(),
    upgrades: v.number(),
    influence: v.number(),
    strength: v.number(),
  }),
  age: v.number(),
  settlements: v.object({ settlement: v.number(), village: v.number(), city: v.number() }),
  completeCards: v.number(),
};
