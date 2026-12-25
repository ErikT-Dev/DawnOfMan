import * as v from "valibot";
import type { MaintenanceState } from "./MaintenanceState";
import { readJson } from "./readJson";

const COUNT = v.pipe(v.number(), v.integer(), v.minValue(0));

const MAINTENANCE_STATE_SCHEMA: v.GenericSchema<unknown, MaintenanceState> = v.object({
  isUnderMaintenance: v.boolean(),
  inProgress: COUNT,
  testMatchesInProgress: COUNT,
  openRooms: COUNT,
});

export function parseMaintenanceState(raw: string): MaintenanceState | null {
  const json = readJson(raw);
  const read = v.safeParse(MAINTENANCE_STATE_SCHEMA, json.ok ? json.value : null);
  return read.success ? read.output : null;
}
