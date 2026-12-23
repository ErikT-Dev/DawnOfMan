import * as v from "valibot";
import { EMAIL_TEST_SETTINGS } from "./EMAIL_TEST_SETTINGS.ts";
import type { StandInEmail } from "./StandInEmail.ts";

const UNDELIVERABLE = "undeliverable";
const SENT = 201;
const REFUSED = 400;
const WRONG_KEY = 401;

const EMAIL_SCHEMA = v.object({
  sender: v.object({ name: v.string(), email: v.string() }),
  to: v.tuple([v.object({ email: v.string() })]),
  subject: v.string(),
  textContent: v.string(),
  htmlContent: v.string(),
});

export class StandInMailbox {
  private received: ReadonlyArray<StandInEmail> = [];

  emails(): ReadonlyArray<StandInEmail> {
    return this.received;
  }

  takeEmails(): ReadonlyArray<StandInEmail> {
    const taken = this.received;
    this.received = [];
    return taken;
  }

  statusAfterReceiving(key: unknown, body: string): number {
    if (key !== EMAIL_TEST_SETTINGS.key) {
      return WRONG_KEY;
    }
    const { sender, to, subject, textContent, htmlContent } = v.parse(
      EMAIL_SCHEMA,
      JSON.parse(body),
    );
    const [{ email }] = to;
    if (email.startsWith(UNDELIVERABLE)) {
      return REFUSED;
    }
    this.received = [
      ...this.received,
      { to: email, from: sender.email, subject, text: textContent, html: htmlContent },
    ];
    return SENT;
  }
}
