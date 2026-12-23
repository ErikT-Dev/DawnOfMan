import { COUNT_SITE_EMAILS_TODAY } from "./COUNT_SITE_EMAILS_TODAY";
import { SITE_EMAILS_PER_DAY } from "./SITE_EMAILS_PER_DAY";

export async function isSiteEmailCapReached(db: D1Database): Promise<boolean> {
  const emails = await db.prepare(COUNT_SITE_EMAILS_TODAY).bind(Date.now()).first<number>("emails");
  return (emails ?? 0) >= SITE_EMAILS_PER_DAY;
}
