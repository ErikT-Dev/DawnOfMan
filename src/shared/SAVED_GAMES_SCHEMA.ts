import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";
import { PLAYER_ICON_SCHEMA } from "./PLAYER_ICON_SCHEMA";
import type { SavedGameView } from "./SavedGameView";

export const SAVED_GAMES_SCHEMA: v.GenericSchema<unknown, ReadonlyArray<SavedGameView>> = v.array(
  v.object({
    code: v.string(),
    round: v.number(),
    victoryPoints: v.number(),
    closedAt: v.number(),
    players: v.array(
      v.object({
        account: v.nullable(ACCOUNT_ID_SCHEMA),
        username: v.string(),
        icon: PLAYER_ICON_SCHEMA,
        hasLeft: v.boolean(),
        isWaiting: v.boolean(),
      }),
    ),
  }),
);
