import * as v from "valibot";
import { settingOf } from "./settingOf";
import { turnstileUrl } from "./turnstileUrl";

const PASSED_SCHEMA = v.object({ success: v.literal(true) });
const LONGEST_WAIT_MS = 5000;

export async function passesHumanCheck(env: object, token: string | undefined): Promise<boolean> {
  const secret = settingOf(env, "TURNSTILE_SECRET_KEY");
  if (secret === null || token === undefined) {
    return false;
  }
  try {
    const answer = await fetch(turnstileUrl(env, "siteverify"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(LONGEST_WAIT_MS),
    });
    return v.is(PASSED_SCHEMA, await answer.json());
  } catch {
    return false;
  }
}
