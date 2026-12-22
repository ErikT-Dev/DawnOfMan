import type { UnitKind } from "../../shared/UnitKind";

export type PieceBadge = {
  readonly piece: UnitKind | "Settlement";
  readonly isTapped: boolean;
};
