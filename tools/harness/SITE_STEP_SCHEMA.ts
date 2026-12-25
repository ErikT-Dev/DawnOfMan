import * as v from "valibot";
import { ROOM_SIZES } from "../../src/shared/ROOM_SIZES.ts";
import { GAME_STEP_SCHEMA } from "./GAME_STEP_SCHEMA.ts";

const AS = {
  as: v.string(),
  token: v.optional(v.picklist(["own", "forged", "other"]), "own"),
};

const TAB = { tab: v.optional(v.picklist([1, 2]), 1) };

const HUMAN_CHECK = { human_check: v.optional(v.boolean(), true) };

export const SITE_STEP_SCHEMA = v.variant("action", [
  v.strictObject({ ...AS, action: v.literal("open_site"), ...TAB }),
  v.strictObject({
    ...AS,
    ...HUMAN_CHECK,
    action: v.literal("make_guest"),
    username: v.string(),
  }),
  v.strictObject({
    ...AS,
    ...HUMAN_CHECK,
    action: v.literal("sign_up"),
    username: v.optional(v.string()),
    email: v.string(),
    password: v.string(),
  }),
  v.strictObject({
    ...AS,
    action: v.literal("confirm_email"),
    link: v.literal("confirm"),
    stale: v.optional(v.boolean(), false),
  }),
  v.strictObject({ ...AS, ...HUMAN_CHECK, action: v.literal("resend_confirmation") }),
  v.strictObject({
    ...AS,
    ...HUMAN_CHECK,
    action: v.picklist(["change_email", "request_reset"]),
    email: v.string(),
  }),
  v.strictObject({ ...AS, action: v.literal("change_username"), username: v.string() }),
  v.strictObject({
    ...AS,
    action: v.literal("change_icon"),
    icon: v.strictObject({ picture: v.string(), color: v.string(), background: v.string() }),
  }),
  v.strictObject({
    ...AS,
    action: v.literal("reset_password"),
    link: v.literal("reset"),
    stale: v.optional(v.boolean(), false),
    password: v.string(),
  }),
  v.strictObject({
    ...AS,
    ...HUMAN_CHECK,
    action: v.literal("log_in"),
    username: v.optional(v.string()),
    email: v.optional(v.string()),
    password: v.string(),
  }),
  v.strictObject({
    ...AS,
    ...HUMAN_CHECK,
    action: v.literal("create_room"),
    public: v.optional(v.boolean(), false),
    secret: v.optional(v.boolean(), false),
    size: v.picklist(ROOM_SIZES),
  }),
  v.strictObject({ ...AS, action: v.picklist(["join_room", "leave_room", "leave_match", "continue_game"]), code: v.string() }),
  v.strictObject({
    ...AS,
    action: v.literal("set_room_size"),
    code: v.string(),
    size: v.picklist(ROOM_SIZES),
  }),
  v.strictObject({ ...AS, action: v.literal("answer_start"), answer: v.picklist(["yes", "no"]) }),
  v.strictObject({ ...AS, action: v.literal("send_chat"), text: v.string() }),
  v.strictObject({ ...AS, action: v.picklist(["mute", "unmute"]), target: v.string() }),
  v.strictObject({ ...AS, action: v.literal("ask_rematch") }),
  v.strictObject({
    ...AS,
    action: v.literal("answer_rematch"),
    answer: v.picklist(["yes", "no"]),
  }),
  v.strictObject({ ...AS, action: v.literal("call_close_vote") }),
  v.strictObject({
    ...AS,
    action: v.literal("answer_close_vote"),
    answer: v.picklist(["yes", "no"]),
  }),
  v.strictObject({ ...AS, action: v.literal("connect"), ...TAB }),
  v.strictObject({ ...AS, action: v.literal("disconnect"), ...TAB }),
  v.strictObject({ ...AS, action: v.literal("open_history"), target: v.string() }),
  v.strictObject({ ...AS, action: v.literal("log_out") }),
  v.strictObject({
    ...AS,
    ...HUMAN_CHECK,
    action: v.literal("delete_account"),
    password: v.string(),
  }),
  v.strictObject({ as: v.string(), action: v.literal("send_raw"), raw: v.string() }),
  v.strictObject({
    ...AS,
    action: v.literal("play"),
    ...TAB,
    step: v.strictObject(GAME_STEP_SCHEMA.entries),
  }),
  v.strictObject({ action: v.literal("run_daily_cleanup") }),
  v.strictObject({
    action: v.literal("export_replay"),
    code: v.string(),
    secret: v.optional(v.boolean(), false),
  }),
  v.strictObject({
    ...AS,
    action: v.literal("create_test_room"),
    size: v.picklist(ROOM_SIZES),
    secret: v.optional(v.boolean(), false),
  }),
  v.strictObject({ action: v.literal("switch_maintenance"), secret: v.boolean() }),
  v.strictObject({ action: v.literal("wait"), seconds: v.number() }),
]);
