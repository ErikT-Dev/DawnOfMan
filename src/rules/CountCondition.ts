import type { UnitKind } from "../shared/UnitKind";

export type CountCondition =
  | { readonly kind: "always" }
  | { readonly kind: "units"; readonly unit: UnitKind; readonly count: number }
  | { readonly kind: "settlement"; readonly level: "village" | "city" };
