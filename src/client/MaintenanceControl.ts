import type { MaintenanceFailure } from "../hosts/MaintenanceFailure";
import type { MaintenanceState } from "../shared/MaintenanceState";

export type MaintenanceControl = {
  readonly state: MaintenanceState | null;
  readonly failure: MaintenanceFailure | null;
  readonly isSending: boolean;
  readonly hasPass: boolean;
  readonly showState: () => Promise<void>;
  readonly switchOn: () => Promise<void>;
  readonly switchOff: () => Promise<void>;
  readonly takePass: () => Promise<void>;
};
