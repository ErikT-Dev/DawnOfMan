import type { Domestication } from "./Domestication";
import type { LandType } from "./LandType";
import type { LastingChange } from "./LastingChange";
import type { LearningSource } from "./LearningSource";
import type { LockedPart } from "./LockedPart";

export type LastingLearning =
  | { readonly kind: "unlocked"; readonly part: LockedPart; readonly from: LearningSource }
  | { readonly kind: "home_terrain"; readonly terrain: LandType; readonly from: LearningSource }
  | { readonly kind: "domestication"; readonly domestication: Domestication }
  | {
      readonly kind: "change";
      readonly change: LastingChange;
      readonly amount: number;
      readonly from: LearningSource;
    }
  | {
      readonly kind: "free";
      readonly part: "hex exhaustion" | "hex recovery";
      readonly from: LearningSource;
    };
