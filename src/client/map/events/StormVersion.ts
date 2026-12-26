import type { Lightning } from "./Lightning";

export type StormVersion = {
  readonly seed: number;
  readonly mainBolt: Lightning;
  readonly sideBolt: Lightning | null;
  readonly rainSlant: number;
  readonly dryShare: number;
  readonly glow: number;
};
