import * as v from "valibot";
import type { MaintenanceSwitch } from "./MaintenanceSwitch";
import { readJson } from "./readJson";
import type { Result } from "./Result";

const MAINTENANCE_SWITCH_SCHEMA: v.GenericSchema<unknown, MaintenanceSwitch> = v.object({
  isUnderMaintenance: v.boolean(),
});

export function parseMaintenanceSwitch(
  raw: string,
): Result<MaintenanceSwitch, "malformed_message"> {
  const json = readJson(raw);
  const read = v.safeParse(MAINTENANCE_SWITCH_SCHEMA, json.ok ? json.value : null);
  return read.success
    ? { ok: true, value: read.output }
    : { ok: false, error: "malformed_message" };
}
