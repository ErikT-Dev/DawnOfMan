import * as v from "valibot";
import { HISTORY_PLAYER_SCHEMA } from "./HISTORY_PLAYER_SCHEMA";

export const HISTORY_WINNER_ENTRIES = {
  player: v.nullable(HISTORY_PLAYER_SCHEMA),
  totalPoints: v.number(),
};
