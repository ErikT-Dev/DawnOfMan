import { EMAIL_TEXTS } from "./EMAIL_TEXTS";
import type { EmailToSend } from "./EmailToSend";
import { settingOf } from "./settingOf";

const EMAIL_SERVICE_ADDRESS = "https://api.brevo.com";
const SENDER_NAME = "Dawn of Man";
const SENT_STATUS = 201;
const LONGEST_WAIT_MS = 10_000;

export async function sendEmail(env: object, { to, kind, link }: EmailToSend): Promise<boolean> {
  const apiKey = settingOf(env, "EMAIL_API_KEY");
  const sender = settingOf(env, "EMAIL_SENDER_ADDRESS");
  if (apiKey === null || sender === null) {
    return false;
  }
  const { subject, beforeLink, afterLink } = EMAIL_TEXTS[kind];
  const address = settingOf(env, "EMAIL_SERVICE_ADDRESS") ?? EMAIL_SERVICE_ADDRESS;
  try {
    const { status } = await fetch(`${address}/v3/smtp/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": apiKey },
      body: JSON.stringify({
        sender: { name: SENDER_NAME, email: sender },
        to: [{ email: to }],
        subject,
        textContent: [beforeLink, link, afterLink].join("\n\n"),
        htmlContent: `<p>${beforeLink}</p><p><a href="${link}">${link}</a></p><p>${afterLink}</p>`,
      }),
      signal: AbortSignal.timeout(LONGEST_WAIT_MS),
    });
    return status === SENT_STATUS;
  } catch {
    return false;
  }
}
