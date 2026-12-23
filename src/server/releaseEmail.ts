import type { EmailReservation } from "./EmailReservation";

export async function releaseEmail(db: D1Database, { id }: EmailReservation): Promise<void> {
  await db.prepare("DELETE FROM sent_emails WHERE id = ?").bind(id).run();
}
