import type { SiteReply } from "../shared/SiteReply";

const TYPES_WITHOUT_LOGIN = [
  "email_confirmed",
  "reset_requested",
  "match_history",
  "match_record",
] as const;

type ReplyWithoutLogin = Extract<
  SiteReply,
  { readonly type: (typeof TYPES_WITHOUT_LOGIN)[number] }
>;

export function isReplyWithoutLogin(reply: SiteReply): reply is ReplyWithoutLogin {
  return TYPES_WITHOUT_LOGIN.some((type) => type === reply.type);
}
