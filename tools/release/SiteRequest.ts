import type { MaintenanceAnswer } from "../../src/hosts/MaintenanceAnswer.ts";
import type { MaintenanceSwitch } from "../../src/shared/MaintenanceSwitch.ts";

export type SiteRequest = (wanted: MaintenanceSwitch | null) => Promise<MaintenanceAnswer>;
