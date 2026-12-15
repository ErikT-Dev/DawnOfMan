import type { Resource } from "../shared/Resource";
import type { UpgradeKind } from "../shared/UpgradeKind";
import type { GivenUnit } from "./GivenUnit";
import type { Tribe } from "./Tribe";

export type GivenTribe = Partial<
  Omit<
    Tribe,
    | "seat"
    | "units"
    | "resources"
    | "upgrades"
    | "actionCount"
    | "influenceCount"
    | "strengthInEffect"
    | "boxTenUses"
    | "turnMoves"
    | "turnHunts"
    | "freeMovesUsed"
    | "complete"
  >
> & {
  readonly complete?: ReadonlyArray<number>;
  readonly units?: ReadonlyArray<GivenUnit>;
  readonly resources?: Readonly<Partial<Record<Resource, number>>>;
  readonly upgrades?: Readonly<Partial<Record<UpgradeKind, number>>>;
};
