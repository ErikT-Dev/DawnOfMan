import type { MasterTarget } from "./MasterTarget";

export type MasterIntent = {
  readonly type: "master";
  readonly target: MasterTarget;
};
