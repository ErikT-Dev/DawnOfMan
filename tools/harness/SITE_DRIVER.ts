import type { ScenarioDriver } from "../../kit/tools/harness-runner/ScenarioDriver.ts";
import { startSiteSession } from "./startSiteSession.ts";
import { unhandledSiteGivenValues } from "./unhandledSiteGivenValues.ts";

export const SITE_DRIVER: ScenarioDriver = {
  name: "site",
  givenFields: new Set(["accounts", "rooms"]),
  steps: new Set([
    "open_site",
    "make_guest",
    "create_room",
    "join_room",
    "answer_start",
    "send_chat",
    "connect",
    "disconnect",
    "wait",
    "log_out",
  ]),
  thenFields: new Set(["accounts", "screen", "rooms", "rejected", "delivered", "online"]),
  nestedFields: new Map([
    ["given.accounts", new Set(["name", "registered", "logged_in", "days_unused"])],
    ["given.rooms", new Set(["code", "size", "public", "players", "state", "match"])],
    ["then.accounts", new Set(["name", "registered", "logged_in", "days_unused", "exists"])],
    ["then.rooms", new Set(["code", "size", "public", "players", "state", "match", "exists"])],
  ]),
  unhandledGivenValues: unhandledSiteGivenValues,
  startSession: startSiteSession,
};
