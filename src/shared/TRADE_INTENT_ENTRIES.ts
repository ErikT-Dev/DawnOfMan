import * as v from "valibot";
import { RESOURCES } from "./RESOURCES";
import { SEATS } from "./SEATS";
import { TRADE_GAINS } from "./TRADE_GAINS";

export const TRADE_INTENT_ENTRIES = {
  type: v.literal("trade"),
  with: v.picklist(SEATS),
  gain: v.picklist(TRADE_GAINS),
  resources: v.exactOptional(v.pipe(v.array(v.picklist(RESOURCES)), v.maxLength(RESOURCES.length))),
  makeRoom: v.exactOptional(v.picklist(RESOURCES)),
};
