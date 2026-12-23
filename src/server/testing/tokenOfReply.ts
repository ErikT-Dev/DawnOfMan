import * as v from "valibot";

const TOKEN_REPLY_SCHEMA = v.object({ token: v.string() });

export function tokenOfReply(reply: unknown): string {
  return v.parse(TOKEN_REPLY_SCHEMA, reply).token;
}
