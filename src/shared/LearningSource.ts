import type { Domestication } from "./Domestication";
import type { SpiritGuidance } from "./SpiritGuidance";
import type { Tradition } from "./Tradition";

export type LearningSource =
  | { readonly kind: "tech"; readonly tech: string }
  | { readonly kind: "tradition"; readonly tradition: Tradition; readonly times: number }
  | { readonly kind: "spirit_guidance"; readonly guidance: SpiritGuidance }
  | { readonly kind: "age"; readonly age: number }
  | { readonly kind: "met_tribe" }
  | { readonly kind: "domestication"; readonly domestication: Domestication }
  | { readonly kind: "experience_box_ten"; readonly times: number };
