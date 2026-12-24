import * as v from "valibot";
import type { GivenMatch } from "../../src/rules/GivenMatch.ts";
import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { DOMESTICATIONS } from "../../src/shared/DOMESTICATIONS.ts";
import { EVENT_CARDS } from "../../src/shared/EVENT_CARDS.ts";
import { EXPERIENCE_BOXES } from "../../src/shared/EXPERIENCE_BOXES.ts";
import { HEX_KEY_SCHEMA } from "../../src/shared/HEX_KEY_SCHEMA.ts";
import { LAND_TYPES } from "../../src/shared/LAND_TYPES.ts";
import { LOCKED_PARTS } from "../../src/shared/LOCKED_PARTS.ts";
import { RESOURCES } from "../../src/shared/RESOURCES.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { SETTLEMENT_LEVELS } from "../../src/shared/SETTLEMENT_LEVELS.ts";
import { SPIRIT_GUIDANCES } from "../../src/shared/SPIRIT_GUIDANCES.ts";
import { TRADITIONS } from "../../src/shared/TRADITIONS.ts";
import { UNIT_KINDS } from "../../src/shared/UNIT_KINDS.ts";
import { UPGRADE_KINDS } from "../../src/shared/UPGRADE_KINDS.ts";

const SEAT_KEY_SCHEMA = v.picklist(["1", "2", "3", "4"]);
const COUNT_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));
const OPTIONAL_COUNT = v.exactOptional(COUNT_SCHEMA);

const GIVEN_UNIT_SCHEMA = v.pipe(
  v.object({
    kind: v.optional(v.picklist(UNIT_KINDS)),
    at: HEX_KEY_SCHEMA,
    moves_used: v.optional(v.number()),
    tapped: v.optional(v.boolean()),
  }),
  v.transform(({ kind, at, moves_used: movesUsed, tapped: isTapped }) => ({
    at,
    ...(kind === undefined ? {} : { kind }),
    ...(movesUsed === undefined ? {} : { movesUsed }),
    ...(isTapped === undefined ? {} : { isTapped }),
  })),
);

const TRIBE_FIELD_NAMES: Readonly<Record<string, string>> = {
  food_limit: "foodLimit",
  health_limit: "healthLimit",
  resource_limit: "resourceLimit",
  victory_points: "victoryPoints",
  marked_boxes: "markedBoxes",
  home_terrain: "homeTerrain",
  traded_with: "tradedWith",
  unspent_influence: "unspentInfluence",
  mastered_ages: "masteredAges",
  lost_settlements: "lostSettlements",
  spirit_guidance: "spiritGuidance",
  time_bank: "timeBankMs",
};

const MS_PER_SECOND = 1000;
const SECONDS_SCHEMA = v.pipe(v.number(), v.minValue(0));

function inMilliseconds(seconds: number): number {
  return Math.round(seconds * MS_PER_SECOND);
}

const GIVEN_TRIBE_FIELDS_SCHEMA = v.object({
  units: v.exactOptional(v.array(GIVEN_UNIT_SCHEMA)),
  action: OPTIONAL_COUNT,
  influence: OPTIONAL_COUNT,
  unspentInfluence: OPTIONAL_COUNT,
  food: OPTIONAL_COUNT,
  foodLimit: OPTIONAL_COUNT,
  health: OPTIONAL_COUNT,
  healthLimit: OPTIONAL_COUNT,
  resources: v.exactOptional(v.record(v.picklist(RESOURCES), COUNT_SCHEMA)),
  resourceLimit: OPTIONAL_COUNT,
  strength: OPTIONAL_COUNT,
  experience: OPTIONAL_COUNT,
  markedBoxes: v.exactOptional(v.array(v.picklist(EXPERIENCE_BOXES))),
  craft: OPTIONAL_COUNT,
  victoryPoints: OPTIONAL_COUNT,
  age: OPTIONAL_COUNT,
  homeTerrain: v.exactOptional(v.picklist(LAND_TYPES)),
  cards: v.exactOptional(
    v.array(
      v.object({
        card: v.pipe(COUNT_SCHEMA, v.minValue(1)),
        discovered: v.optional(v.array(v.string()), []),
        mastered: v.optional(v.array(v.string()), []),
        chosen: v.optional(v.record(v.string(), v.string()), {}),
      }),
    ),
  ),
  complete: v.exactOptional(v.array(v.pipe(COUNT_SCHEMA, v.minValue(1)))),
  unlocked: v.exactOptional(v.array(v.picklist(LOCKED_PARTS))),
  upgrades: v.exactOptional(v.record(v.picklist(UPGRADE_KINDS), COUNT_SCHEMA)),
  tradedWith: v.exactOptional(v.array(v.picklist(SEATS))),
  masteredAges: v.exactOptional(v.array(COUNT_SCHEMA)),
  settlements: v.exactOptional(
    v.array(v.object({ level: v.picklist(SETTLEMENT_LEVELS), at: HEX_KEY_SCHEMA })),
  ),
  lostSettlements: v.exactOptional(v.array(v.picklist(SETTLEMENT_LEVELS))),
  domesticated: v.exactOptional(
    v.array(v.object({ kind: v.picklist(DOMESTICATIONS), at: HEX_KEY_SCHEMA })),
  ),
  traditions: v.exactOptional(v.record(v.picklist(TRADITIONS), COUNT_SCHEMA)),
  spiritGuidance: v.exactOptional(v.array(v.picklist(SPIRIT_GUIDANCES))),
  timeBankMs: v.exactOptional(v.pipe(SECONDS_SCHEMA, v.transform(inMilliseconds))),
});

const GIVEN_TRIBE_SCHEMA = v.pipe(
  v.record(v.string(), v.unknown()),
  v.transform((tribe) =>
    Object.fromEntries(
      Object.entries(tribe).map(([field, value]) => [TRIBE_FIELD_NAMES[field] ?? field, value]),
    ),
  ),
  GIVEN_TRIBE_FIELDS_SCHEMA,
);

const GIVEN_HEX_SCHEMA = v.pipe(
  v.object({
    at: HEX_KEY_SCHEMA,
    hex: v.number(),
    face_down: v.optional(v.boolean()),
    exhausted_by: v.optional(v.picklist(SEATS)),
    recovered: v.optional(v.boolean()),
  }),
  v.transform(({ at, hex, face_down: isFaceDown, exhausted_by: exhaustedBy, recovered: isRecovered }) => ({
    at,
    hex,
    ...(isFaceDown === undefined ? {} : { faceDown: isFaceDown }),
    ...(exhaustedBy === undefined ? {} : { exhaustedBy }),
    ...(isRecovered === undefined ? {} : { isRecovered }),
  })),
);

const CARD_LIST_SCHEMA = v.exactOptional(v.array(v.pipe(COUNT_SCHEMA, v.minValue(1))));

export const GIVEN_MATCH_SCHEMA: v.GenericSchema<unknown, GivenMatch> = v.pipe(
  v.object({
    players: v.exactOptional(v.picklist(PLAYER_COUNTS)),
    seed: v.exactOptional(v.pipe(v.number(), v.integer())),
    round: v.exactOptional(v.number()),
    turn: v.exactOptional(v.picklist(SEATS)),
    hexes: v.exactOptional(v.array(GIVEN_HEX_SCHEMA)),
    tribes: v.exactOptional(v.record(SEAT_KEY_SCHEMA, GIVEN_TRIBE_SCHEMA)),
    deck_in_play: v.exactOptional(v.pipe(COUNT_SCHEMA, v.maxValue(6))),
    card_row: CARD_LIST_SCHEMA,
    decks: v.exactOptional(
      v.record(v.picklist(["0", "1", "2", "3", "4", "5", "6"]), v.array(v.pipe(COUNT_SCHEMA, v.minValue(1)))),
    ),
    cards_taken: OPTIONAL_COUNT,
    discards: CARD_LIST_SCHEMA,
    events: v.exactOptional(v.array(v.picklist(EVENT_CARDS))),
    event_deck: v.exactOptional(v.array(v.picklist(EVENT_CARDS))),
    clock: v.exactOptional(SECONDS_SCHEMA),
    pending: v.exactOptional(
      v.object({ kind: v.literal("lose_unit"), by: v.picklist(SEATS) }),
    ),
  }),
  v.transform(({ deck_in_play: deckInPlay, card_row: cardRow, cards_taken: cardsTaken, event_deck: eventDeck, clock, ...match }) => ({
    ...match,
    ...(clock === undefined ? {} : { clockMs: inMilliseconds(clock) }),
    ...(deckInPlay === undefined ? {} : { deckInPlay }),
    ...(cardRow === undefined ? {} : { cardRow }),
    ...(cardsTaken === undefined ? {} : { cardsTaken }),
    ...(eventDeck === undefined ? {} : { eventDeck }),
  })),
);
