import * as v from "valibot";
import { DOMESTICATIONS } from "./DOMESTICATIONS";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { SETTLEMENT_LEVELS } from "./SETTLEMENT_LEVELS";

const HEX_KEYS_SCHEMA = v.array(HEX_KEY_SCHEMA);

export const TILE_CHOICES_SCHEMA = v.object({
  units: v.array(
    v.object({
      unit: HEX_KEY_SCHEMA,
      move: HEX_KEYS_SCHEMA,
      scout: HEX_KEYS_SCHEMA,
      attack: HEX_KEYS_SCHEMA,
      create: v.array(v.object({ partner: HEX_KEY_SCHEMA, at: HEX_KEYS_SCHEMA })),
      buildHelpers: HEX_KEYS_SCHEMA,
      upgradeHelpers: HEX_KEYS_SCHEMA,
      rebuild: v.array(
        v.object({ level: v.picklist(SETTLEMENT_LEVELS), helpers: HEX_KEYS_SCHEMA }),
      ),
      domesticate: v.array(v.object({ kind: v.picklist(DOMESTICATIONS), at: HEX_KEYS_SCHEMA })),
    }),
  ),
  exhaust: HEX_KEYS_SCHEMA,
  recover: HEX_KEYS_SCHEMA,
  homeTerrain: HEX_KEYS_SCHEMA,
  escape: v.array(v.object({ at: HEX_KEY_SCHEMA, path: HEX_KEYS_SCHEMA })),
});
