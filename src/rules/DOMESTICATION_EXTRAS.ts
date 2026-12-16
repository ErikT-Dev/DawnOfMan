import type { Domestication } from "../shared/Domestication";
import type { ExtraType } from "../shared/ExtraType";

export const DOMESTICATION_EXTRAS: Readonly<Record<Domestication, ExtraType>> = {
  animals: "Herds",
  grains: "Grains",
};
