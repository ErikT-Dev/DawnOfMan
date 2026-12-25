import type { MaintenanceState } from "../shared/MaintenanceState";
import type { Result } from "../shared/Result";
import type { MaintenanceFailure } from "./MaintenanceFailure";

export type MaintenanceAnswer = Result<MaintenanceState, MaintenanceFailure>;
