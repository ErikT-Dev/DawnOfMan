import { BOT_ACCOUNT_PREFIX } from "./BOT_ACCOUNT_PREFIX";

export const IS_BOT_PLACE = `place.value ->> 'account' LIKE '${BOT_ACCOUNT_PREFIX}%'`;
