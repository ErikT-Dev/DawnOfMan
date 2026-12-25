import type { MaintenanceAnswer } from "../hosts/MaintenanceAnswer";
import type { MaintenanceFailure } from "../hosts/MaintenanceFailure";
import type { MaintenanceSwitch } from "../shared/MaintenanceSwitch";

export type MaintenanceRequests = {
  readonly ask: (secret: string, wanted: MaintenanceSwitch | null) => Promise<MaintenanceAnswer>;
  readonly takePass: (secret: string) => Promise<MaintenanceFailure | null>;
};
