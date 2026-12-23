import type { EmailReservation } from "./EmailReservation";
import type { EmailToSend } from "./EmailToSend";
import { releaseEmail } from "./releaseEmail";
import { sendEmail } from "./sendEmail";

export async function sendReservedEmail(
  env: Env,
  reservation: EmailReservation,
  { kind, link }: Omit<EmailToSend, "to">,
): Promise<boolean> {
  const isSent = await sendEmail(env, { to: reservation.email, kind, link });
  if (!isSent) {
    await releaseEmail(env.DB, reservation);
  }
  return isSent;
}
