import * as v from "valibot";
import type { MaintenanceState } from "../shared/MaintenanceState";
import { IS_WAITING_OR_RUNNING } from "./IS_WAITING_OR_RUNNING";

const READ_STATE = `SELECT EXISTS (SELECT 1 FROM maintenance) AS isUnderMaintenance,
count(*) FILTER (WHERE state = 'running' AND is_test = 0) AS inProgress,
count(*) FILTER (WHERE state = 'running' AND is_test = 1) AS testMatchesInProgress,
count(*) AS openRooms
FROM rooms WHERE ${IS_WAITING_OR_RUNNING}`;

const STATE_SCHEMA: v.GenericSchema<unknown, MaintenanceState> = v.object({
  isUnderMaintenance: v.pipe(
    v.number(),
    v.transform((flag) => flag === 1),
  ),
  inProgress: v.number(),
  testMatchesInProgress: v.number(),
  openRooms: v.number(),
});

export async function readMaintenanceState(db: D1Database): Promise<MaintenanceState> {
  return v.parse(STATE_SCHEMA, await db.prepare(READ_STATE).first());
}
