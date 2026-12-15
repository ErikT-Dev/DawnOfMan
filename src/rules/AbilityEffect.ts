import type { TechEffect } from "./TechEffect";

export type AbilityEffect = Extract<
  TechEffect,
  { readonly kind: "ability" | "tap_ability" | "settlement_birth_ability" | "draw_card" }
>;
