import { describe, expect, it } from "vitest";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { SiteIntent } from "../shared/SiteIntent";
import { DAY_MS } from "./DAY_MS";
import { databaseRows } from "./testing/databaseRows";
import { makeGuestToken } from "./testing/makeGuestToken";
import { rejectedReply } from "./testing/rejectedReply";
import { sendAs } from "./testing/sendAs";
import { sendSiteIntent } from "./testing/sendSiteIntent";
import { setLastUse } from "./testing/setLastUse";
import { watchConsole } from "./testing/watchConsole";

type TypeWithToken<Intent> = Intent extends { readonly type: infer Type }
  ? "token" extends keyof Intent
    ? Type
    : never
  : never;

type IntentWithToken = TypeWithToken<SiteIntent>;

const FIELDS: Readonly<Record<IntentWithToken, Readonly<Record<string, unknown>>>> = {
  open_site: {},
  sign_up: { username: "Newer", email: "newer@example.com", password: "hunter-gatherer" },
  resend_confirmation: {},
  change_email: { email: "newer@example.com" },
  change_username: { username: "Newer" },
  change_icon: { icon: { picture: "owl", color: "#ffffff", background: "#102030" } },
  create_room: { isPublic: false, size: 2 },
  join_room: { code: "ABCDEF" },
  leave_room: { code: "ABCDEF" },
  set_room_size: { code: "ABCDEF", size: 3 },
  answer_start: { answer: "yes" },
  continue_game: { code: "ABCDEF" },
  call_close_vote: { code: "ABCDEF" },
  answer_close_vote: { code: "ABCDEF", answer: "yes" },
  leave_match: { code: "ABCDEF" },
  log_out: {},
  delete_account: { password: "hunter-gatherer" },
};

const TYPES_FOR_VISITORS_TOO = ["open_site", "sign_up"];

const FORGED_TOKEN = "f".repeat(64);

describe("an intent of a player whose login does not hold", () => {
  it.each(Object.entries(FIELDS))(
    "refuses %s with a forged or expired token, and changes and logs nothing",
    async (type, fields) => {
      const username = `Expired_${type}`.slice(0, 20);
      const expired = await makeGuestToken(username);
      await setLastUse(username, Date.now() - 90 * DAY_MS);
      const before = await databaseRows();
      const linesLogged = watchConsole();

      const forgedAnswer = await sendAs(FORGED_TOKEN, type, fields);
      const expiredAnswer = await sendAs(expired, type, fields);

      expect(forgedAnswer.reply).toEqual(rejectedReply("invalid_token"));
      expect(expiredAnswer.reply).toEqual(rejectedReply("not_logged_in"));
      expect(await databaseRows()).toEqual(before);
      expect(linesLogged()).toEqual([]);
    },
  );

  it.each(Object.entries(FIELDS).filter(([type]) => !TYPES_FOR_VISITORS_TOO.includes(type)))(
    "refuses %s without a token, and changes and logs nothing",
    async (type, fields) => {
      const before = await databaseRows();
      const linesLogged = watchConsole();

      const { reply } = await sendSiteIntent({
        humanCheck: crypto.randomUUID(),
        ...fields,
        type,
        protocolVersion: PROTOCOL_VERSION,
      });

      expect(reply).toEqual(rejectedReply("not_logged_in"));
      expect(await databaseRows()).toEqual(before);
      expect(linesLogged()).toEqual([]);
    },
  );
});
