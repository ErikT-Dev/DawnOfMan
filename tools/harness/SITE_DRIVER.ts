import type { ScenarioDriver } from "../../kit/tools/harness-runner/ScenarioDriver.ts";
import { startSiteSession } from "./startSiteSession.ts";
import { unhandledSiteGivenValues } from "./unhandledSiteGivenValues.ts";

export const SITE_DRIVER: ScenarioDriver = {
  name: "site",
  givenFields: new Set(["accounts", "rooms", "today"]),
  steps: new Set([
    "open_site",
    "make_guest",
    "sign_up",
    "confirm_email",
    "resend_confirmation",
    "log_in",
    "create_room",
    "join_room",
    "answer_start",
    "send_chat",
    "connect",
    "disconnect",
    "wait",
    "log_out",
  ]),
  thenFields: new Set(["accounts", "screen", "rooms", "rejected", "delivered", "online", "emails"]),
  nestedFields: new Map([
    [
      "given.accounts",
      new Set([
        "name",
        "registered",
        "logged_in",
        "days_unused",
        "email",
        "email_confirmed",
        "password",
        "failed_logins",
        "emails_today",
      ]),
    ],
    ["given.today", new Set(["emails"])],
    ["given.rooms", new Set(["code", "size", "public", "players", "state", "match"])],
    [
      "then.accounts",
      new Set([
        "name",
        "registered",
        "logged_in",
        "days_unused",
        "exists",
        "email",
        "email_confirmed",
        "failed_logins",
        "emails_today",
      ]),
    ],
    ["then.rooms", new Set(["code", "size", "public", "players", "state", "match", "exists"])],
  ]),
  unhandledGivenValues: unhandledSiteGivenValues,
  startSession: startSiteSession,
};
