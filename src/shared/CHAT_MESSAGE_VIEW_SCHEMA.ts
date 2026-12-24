import * as v from "valibot";

export const CHAT_MESSAGE_VIEW_SCHEMA = v.object({
  id: v.number(),
  from: v.number(),
  username: v.string(),
  text: v.string(),
  sentAt: v.number(),
});
