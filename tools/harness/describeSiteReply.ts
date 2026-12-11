import type { SiteReply } from "./SiteReply.ts";

export function describeSiteReply(reply: SiteReply): string {
  return reply.type === "rejected" ? reply.reason : reply.type;
}
