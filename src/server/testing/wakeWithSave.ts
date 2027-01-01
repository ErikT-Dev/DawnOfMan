import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import * as v from "valibot";
import { MATCH_SETUP_SCHEMA } from "../MATCH_SETUP_SCHEMA";
import { readMatchRow } from "../readMatchRow";
import { readStoredJson } from "../readStoredJson";
import type { OldSave } from "./OldSave";

const WRITE_SAVE = `UPDATE saved_match SET schema_version = ?, seed = ?, setup = ?, state = ?,
action_count = ?`;

const RUNNING_CLOCK_SCHEMA = v.object({
  game: v.object({ turnClock: v.object({ runningSince: v.nullable(v.number()) }) }),
});

function withRunningClockFromNow(state: string): string {
  const { runningSince } = readStoredJson(state, RUNNING_CLOCK_SCHEMA).game.turnClock;
  return runningSince === null
    ? state
    : state.replace(
        `"runningSince":${String(runningSince)}`,
        `"runningSince":${String(Date.now())}`,
      );
}

export async function wakeWithSave(id: string, save: OldSave): Promise<void> {
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, (instance, { storage }) => {
    const { sql } = storage;
    const seats = readMatchRow(sql).setup.seats;
    const oldSeats = readStoredJson(save.savedMatch.setup, MATCH_SETUP_SCHEMA).seats;
    function withNewAccounts(text: string): string {
      return oldSeats.reduce(
        (changed, { account }, index) => changed.replaceAll(account, seats[index]?.account ?? ""),
        text,
      );
    }
    const { schemaVersion, seed, setup, state, actionCount } = save.savedMatch;
    const stateNow = withRunningClockFromNow(withNewAccounts(state));
    sql.exec(WRITE_SAVE, schemaVersion, seed, withNewAccounts(setup), stateNow, actionCount);
    sql.exec("DELETE FROM action_log");
    for (const { seat, actionId, position, action } of save.actionLog) {
      sql.exec(
        "INSERT INTO action_log (seat, action_id, position, action) VALUES (?, ?, ?, ?)",
        seat,
        actionId,
        position,
        action,
      );
    }
  });
  await evictDurableObject(stub);
  await stub.connectedAccounts();
}
