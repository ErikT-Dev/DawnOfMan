import * as v from "valibot";
import { PLAYER_ICON_SCHEMA } from "../../src/shared/PLAYER_ICON_SCHEMA.ts";
import { ROOM_SIZES } from "../../src/shared/ROOM_SIZES.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { CHAT_SCHEMA } from "./CHAT_SCHEMA.ts";
import { GIVEN_MATCH_SCHEMA } from "./GIVEN_MATCH_SCHEMA.ts";

const GIVEN_LEFT_SCHEMA = v.pipe(
  v.object({
    tribes: v.optional(v.record(v.string(), v.object({ left: v.optional(v.boolean(), false) })), {}),
  }),
  v.transform(({ tribes }) => ({
    left: SEATS.filter((seat) => tribes[String(seat)]?.left === true),
  })),
);

const GIVEN_ROOM_MATCH_SCHEMA = v.intersect([
  GIVEN_MATCH_SCHEMA,
  GIVEN_LEFT_SCHEMA,
  v.object({ away: v.optional(v.array(v.picklist(SEATS)), []) }),
]);

export const GIVEN_SITE_SCHEMA = v.object({
  now: v.optional(v.pipe(v.string(), v.isoTimestamp()), "2026-12-10T12:00:00Z"),
  maintenance: v.optional(v.boolean(), false),
  today: v.optional(v.object({ emails: v.optional(v.number(), 0), matches_started: v.optional(v.number(), 0), chat_messages: v.optional(v.number(), 0) }), {}),
  accounts: v.optional(v.array(
      v.object({
        name: v.string(),
        registered: v.optional(v.boolean(), false),
        logged_in: v.optional(v.boolean(), true),
        days_unused: v.optional(v.number(), 0),
        email: v.optional(v.string()),
        email_confirmed: v.optional(v.boolean(), false),
        password: v.optional(v.string()),
        failed_logins: v.optional(v.number(), 0),
        emails_today: v.optional(v.number(), 0),
        starts_today: v.optional(v.number(), 0),
        actions_today: v.optional(v.number(), 0),
        icon: v.optional(PLAYER_ICON_SCHEMA),
        username_changes: v.optional(v.number(), 0),
        icon_changes: v.optional(v.number(), 0),
        saved_games: v.optional(v.array(v.string()), []),
      }),
    ), []),
  rooms: v.optional(
    v.array(
      v.object({
        code: v.string(),
        size: v.optional(v.picklist(ROOM_SIZES), 2),
        public: v.optional(v.boolean(), false),
        players: v.pipe(v.array(v.string()), v.minLength(1)),
        state: v.optional(v.picklist(["waiting", "running", "ended", "saved"]), "waiting"),
        match: v.optional(GIVEN_ROOM_MATCH_SCHEMA),
        chat: v.optional(CHAT_SCHEMA, []),
      }),
    ),
    [],
  ),
});
