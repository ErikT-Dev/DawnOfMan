import type { ActionCheck } from "./ActionCheck";
import type { UnitChecks } from "./UnitChecks";

export type ActionChecks = {
  readonly units: ReadonlyArray<UnitChecks>;
  readonly exhaust: ActionCheck;
  readonly recover: ActionCheck;
};
