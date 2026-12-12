import type { ScoutIntent } from "../shared/ScoutIntent";
import type { ScoutPlan } from "./ScoutPlan";

export type ScoutChoice =
  | { readonly kind: "plan"; readonly plan: ScoutPlan }
  | { readonly kind: "send"; readonly intent: ScoutIntent };
