import type { Resource } from "../shared/Resource";
import type { GivenUnit } from "./GivenUnit";
import type { Tribe } from "./Tribe";

export type GivenTribe = Partial<
  Omit<
    Tribe,
    | "seat"
    | "units"
    | "resources"
    | "actionCount"
    | "influenceCount"
    | "strengthInEffect"
    | "boxTenUses"
  >
> & {
  readonly units?: ReadonlyArray<GivenUnit>;
  readonly resources?: Readonly<Partial<Record<Resource, number>>>;
};
