import type { GivenUnit } from "./GivenUnit";

export type GivenTribe = {
  readonly units?: ReadonlyArray<GivenUnit>;
  readonly action?: number;
};
