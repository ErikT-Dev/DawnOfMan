import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "./ACCOUNT_ID_SCHEMA";

export const CHAT_MESSAGE_VIEW_SCHEMA = v.object({
  id: v.number(),
  from: v.number(),
  account: ACCOUNT_ID_SCHEMA,
  username: v.string(),
  text: v.string(),
  sentAt: v.number(),
});
