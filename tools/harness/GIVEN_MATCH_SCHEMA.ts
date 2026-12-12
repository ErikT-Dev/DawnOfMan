import * as v from "valibot";
import type { GivenMatch } from "../../src/rules/GivenMatch.ts";
import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { HEX_KEY_SCHEMA } from "../../src/shared/HEX_KEY_SCHEMA.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { UNIT_KINDS } from "../../src/shared/UNIT_KINDS.ts";

const SEAT_KEY_SCHEMA = v.picklist(["1", "2", "3", "4"]);

const GIVEN_UNIT_SCHEMA = v.pipe(
  v.object({
    kind: v.optional(v.picklist(UNIT_KINDS)),
    at: HEX_KEY_SCHEMA,
    moves_used: v.optional(v.number()),
  }),
  v.transform(({ kind, at, moves_used: movesUsed }) => ({
    at,
    ...(kind === undefined ? {} : { kind }),
    ...(movesUsed === undefined ? {} : { movesUsed }),
  })),
);

const GIVEN_TRIBE_SCHEMA = v.pipe(
  v.object({
    units: v.optional(v.array(GIVEN_UNIT_SCHEMA)),
    action: v.optional(v.number()),
  }),
  v.transform(({ units, action }) => ({
    ...(units === undefined ? {} : { units }),
    ...(action === undefined ? {} : { action }),
  })),
);

const GIVEN_HEX_SCHEMA = v.pipe(
  v.object({ at: HEX_KEY_SCHEMA, hex: v.number(), face_down: v.optional(v.boolean()) }),
  v.transform(({ at, hex, face_down: isFaceDown }) => ({
    at,
    hex,
    ...(isFaceDown === undefined ? {} : { faceDown: isFaceDown }),
  })),
);

export const GIVEN_MATCH_SCHEMA: v.GenericSchema<unknown, GivenMatch> = v.pipe(
  v.object({
    players: v.optional(v.picklist(PLAYER_COUNTS)),
    round: v.optional(v.number()),
    turn: v.optional(v.picklist(SEATS)),
    hexes: v.optional(v.array(GIVEN_HEX_SCHEMA)),
    tribes: v.optional(v.record(SEAT_KEY_SCHEMA, GIVEN_TRIBE_SCHEMA)),
  }),
  v.transform(({ players, round, turn, hexes, tribes }) => ({
    ...(players === undefined ? {} : { players }),
    ...(round === undefined ? {} : { round }),
    ...(turn === undefined ? {} : { turn }),
    ...(hexes === undefined ? {} : { hexes }),
    ...(tribes === undefined ? {} : { tribes }),
  })),
);
