import * as v from "valibot";
import { CARD_NUMBER_SCHEMA } from "./CARD_NUMBER_SCHEMA";

export const MASTER_TARGET_SCHEMA = v.variant("kind", [
  v.object({ kind: v.literal("tech"), tech: v.string() }),
  v.object({ kind: v.literal("card"), card: CARD_NUMBER_SCHEMA }),
  v.object({ kind: v.literal("age"), age: v.pipe(v.number(), v.integer(), v.minValue(0)) }),
]);
