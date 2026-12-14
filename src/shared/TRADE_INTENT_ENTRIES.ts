import * as v from "valibot";
import { SEATS } from "./SEATS";
import { TRADE_GAINS } from "./TRADE_GAINS";

export const TRADE_INTENT_ENTRIES = {
  type: v.literal("trade"),
  with: v.picklist(SEATS),
  gain: v.picklist(TRADE_GAINS),
};
