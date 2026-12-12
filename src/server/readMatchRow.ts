import type { RoomSql } from "./RoomSql";
import * as v from "valibot";
import type { MatchSetup } from "./MatchSetup";
import { MATCH_SETUP_SCHEMA } from "./MATCH_SETUP_SCHEMA";
import { readStoredJson } from "./readStoredJson";
import { SAVED_ROOM_STATE_SCHEMA } from "./SAVED_ROOM_STATE_SCHEMA";
import type { SavedRoomState } from "./SavedRoomState";

type MatchRow = {
  readonly seed: number;
  readonly setup: MatchSetup;
  readonly state: SavedRoomState;
  readonly actionCount: number;
};

const MATCH_ROW_SCHEMA = v.object({
  seed: v.number(),
  setup: v.string(),
  state: v.string(),
  actionCount: v.number(),
});

export function readMatchRow(sql: RoomSql): MatchRow {
  const row = v.parse(
    MATCH_ROW_SCHEMA,
    sql
      .exec("SELECT seed, setup, state, action_count AS actionCount FROM saved_match WHERE id = 1")
      .one(),
  );
  return {
    seed: row.seed,
    setup: readStoredJson(row.setup, MATCH_SETUP_SCHEMA),
    state: readStoredJson(row.state, SAVED_ROOM_STATE_SCHEMA),
    actionCount: row.actionCount,
  };
}
