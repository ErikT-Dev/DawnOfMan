import * as v from "valibot";
import { RESOURCES } from "./RESOURCES";
import { SEATS } from "./SEATS";
import type { WaitingChoice } from "./WaitingChoice";

export const WAITING_CHOICE_SCHEMA: v.GenericSchema<unknown, WaitingChoice | null> = v.nullable(
  v.variant("kind", [
    v.object({
      kind: v.literal("make_room"),
      by: v.picklist(SEATS),
      resource: v.picklist(RESOURCES),
    }),
    v.object({ kind: v.literal("lose_unit"), by: v.picklist(SEATS) }),
  ]),
);
