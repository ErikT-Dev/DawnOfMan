import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import { BOT_ACCOUNT_PREFIX } from "./BOT_ACCOUNT_PREFIX";
import { randomPlayerIcon } from "./randomPlayerIcon";
import type { RoomPlace } from "./RoomPlace";

export function newBotPlace(number: number): RoomPlace {
  return {
    account: v.parse(ACCOUNT_ID_SCHEMA, `${BOT_ACCOUNT_PREFIX}${String(number)}`),
    username: `Bot ${String(number)}`,
    icon: randomPlayerIcon(),
  };
}
