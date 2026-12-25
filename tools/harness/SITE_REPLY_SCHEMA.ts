import * as v from "valibot";

const ROOM_VIEW_SCHEMA = v.object({
  code: v.string(),
  state: v.picklist(["waiting", "running", "ended"]),
});

const SITE_VIEW_SCHEMA = v.object({
  username: v.string(),
  isRegistered: v.boolean(),
  room: v.nullable(ROOM_VIEW_SCHEMA),
  savedGames: v.array(v.object({ code: v.string() })),
});

export const SITE_REPLY_SCHEMA = v.variant("type", [
  v.object({ type: v.literal("guest_made"), token: v.string(), view: SITE_VIEW_SCHEMA }),
  v.object({ type: v.literal("logged_in"), token: v.string(), view: SITE_VIEW_SCHEMA }),
  v.object({ type: v.literal("site_view"), view: SITE_VIEW_SCHEMA }),
  v.object({ type: v.literal("visitor_view") }),
  v.object({ type: v.literal("logged_out") }),
  v.object({ type: v.literal("email_confirmed") }),
  v.object({ type: v.literal("reset_requested") }),
  v.object({
    type: v.literal("match_history"),
    history: v.object({ entries: v.array(v.object({ recordId: v.string() })) }),
  }),
  v.object({
    type: v.literal("match_record"),
    record: v.object({
      recordId: v.string(),
      startedAt: v.number(),
      players: v.array(
        v.object({
          player: v.nullable(v.object({ username: v.string() })),
          result: v.string(),
          totalPoints: v.number(),
        }),
      ),
    }),
  }),
  v.object({ type: v.literal("rejected"), reason: v.string() }),
]);
