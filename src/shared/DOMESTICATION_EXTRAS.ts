import type { Domestication } from "./Domestication";
import type { ExtraType } from "./ExtraType";

export const DOMESTICATION_EXTRAS: Readonly<Record<Domestication, ExtraType>> = {
  animals: "Herds",
  grains: "Grains",
};
