import type { Resource } from "../shared/Resource";
import type { Settlement } from "../shared/Settlement";
import type { Tradition } from "../shared/Tradition";
import type { UpgradeKind } from "../shared/UpgradeKind";
import type { GivenUnit } from "./GivenUnit";
import type { Tribe } from "./Tribe";

export type GivenTribe = Partial<
  Omit<
    Tribe,
    | "seat"
    | "units"
    | "settlements"
    | "pieceOrder"
    | "nextPieceId"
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
    | "traditions"
    | "departure"
  >
> & {
  readonly complete?: ReadonlyArray<number>;
  readonly units?: ReadonlyArray<GivenUnit>;
  readonly settlements?: ReadonlyArray<Settlement>;
  readonly resources?: Readonly<Partial<Record<Resource, number>>>;
  readonly upgrades?: Readonly<Partial<Record<UpgradeKind, number>>>;
  readonly traditions?: Readonly<Partial<Record<Tradition, number>>>;
};
