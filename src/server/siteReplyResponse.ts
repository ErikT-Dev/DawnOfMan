import type { SiteReply } from "../shared/SiteReply";

const REJECTED_STATUS = 400;

export function siteReplyResponse(reply: SiteReply): Response {
  return Response.json(reply, { status: reply.type === "rejected" ? REJECTED_STATUS : 200 });
}
