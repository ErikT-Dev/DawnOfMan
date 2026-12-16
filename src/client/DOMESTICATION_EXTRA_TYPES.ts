import type { Domestication } from "../shared/Domestication";
import type { ExtraType } from "../shared/ExtraType";

export const DOMESTICATION_EXTRA_TYPES: Readonly<Record<Domestication, ExtraType>> = {
  animals: "Herds",
  grains: "Grains",
};
