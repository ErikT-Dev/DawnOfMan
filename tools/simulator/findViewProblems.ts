import { isDeepStrictEqual } from "node:util";
import { clockViewOf } from "../../src/rules/clockViewOf.ts";
import { comparePlaces } from "../../src/rules/comparePlaces.ts";
import { domesticationBonusOf } from "../../src/rules/domesticationBonusOf.ts";
import { eventSpotsOf } from "../../src/rules/eventSpotsOf.ts";
import { gatheringOptionsOf } from "../../src/rules/gatheringOptionsOf.ts";
import { hasFoodTypeTech } from "../../src/rules/hasFoodTypeTech.ts";
import { hexEffectOf } from "../../src/rules/hexEffectOf.ts";
import { hexForagedBy } from "../../src/rules/hexForagedBy.ts";
import { isPlentyChoiceHex } from "../../src/rules/isPlentyChoiceHex.ts";
import { learningsOf } from "../../src/rules/learningsOf.ts";
import { namedTechEffectsOf } from "../../src/rules/namedTechEffectsOf.ts";
import { ownForageEffectOf } from "../../src/rules/ownForageEffectOf.ts";
import { seasonOf } from "../../src/rules/seasonOf.ts";
import { tribeViewOf } from "../../src/rules/tribeViewOf.ts";
import type { MapHex } from "../../src/rules/MapHex.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import type { OwnView } from "../../src/shared/OwnView.ts";
import { NO_LEARNINGS } from "../../src/shared/NO_LEARNINGS.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";

const ID = "views-show-open-information";

type SeatlessParts = {
  readonly hexesInPlaceOrder: ReadonlyArray<MapHex>;
  readonly tribes: ReadonlyArray<TribeView>;
};

function seatlessPartsOf(room: RoomMatch): SeatlessParts {
  return {
    hexesInPlaceOrder: [...room.state.hexes].sort((first, second) =>
      comparePlaces(first.at, second.at),
    ),
    tribes: room.state.tribes.map(tribeViewOf),
  };
}

function ownInformation(room: RoomMatch, parts: SeatlessParts, viewer: Tribe | undefined): OwnView {
  if (viewer === undefined) {
    return { domesticationRange: 0, hexes: [], learnings: NO_LEARNINGS };
  }
  const named = namedTechEffectsOf(viewer);
  const effects = named.map(({ effect }) => effect);
  return {
    domesticationRange: domesticationBonusOf(viewer).range,
    hexes: parts.hexesInPlaceOrder
      .filter(({ isFaceUp }) => isFaceUp)
      .map((mapHex) => ({
        at: mapHex.at,
        effect: ownForageEffectOf(viewer, mapHex, room.state.hexes, effects),
        hasFoodTypeTech: hasFoodTypeTech(effects, mapHex),
      })),
    learnings: learningsOf(viewer, named),
  };
}

function openInformation(
  room: RoomMatch,
  parts: SeatlessParts,
  seat: Seat,
  stateVersion: number,
): unknown {
  const { state } = room;
  const viewer = state.tribes.find((tribe) => tribe.seat === seat);
  return {
    seat,
    stateVersion,
    round: state.round,
    season: seasonOf(state.round),
    turn: state.turn,
    hexes: parts.hexesInPlaceOrder.map((mapHex) => {
      const { at, hex, land, forage, extra, isFaceUp, exhaustedBy, isRecovered } = mapHex;
      const foraged = viewer === undefined ? mapHex : hexForagedBy(viewer, mapHex);
      return isFaceUp
        ? {
            kind: "face_up",
            at,
            hex,
            land,
            forage,
            extra,
            effect: hexEffectOf(hex),
            exhaustedBy,
            isRecovered,
            eventSpots: eventSpotsOf(state.events, mapHex),
            needsPlentyChoice: isPlentyChoiceHex(state.events, foraged),
          }
        : { kind: "face_down", at };
    }),
    tribes: parts.tribes,
    deckInPlay: state.deckInPlay,
    cardsTaken: state.cardsTaken,
    cardRow: state.cardRow,
    discards: state.discards,
    decksLeft: state.decks.map((deck) => deck.length),
    events: state.events,
    eventDeckLeft: state.eventDeck.length,
    winners: state.winners,
    clock: clockViewOf(state),
    gatheringOptions: viewer === undefined ? [] : gatheringOptionsOf(viewer, state.tribes),
    waitingChoice: state.waitingChoice,
    own: ownInformation(room, parts, viewer),
  };
}

export function findViewProblems(
  room: RoomMatch,
  heldViews: ReadonlyMap<Seat, PlayerView>,
): ReadonlyArray<InvariantFinding> {
  const parts = seatlessPartsOf(room);
  return room.players.flatMap(({ seat, stateVersion }) => {
    const held = heldViews.get(seat);
    if (held === undefined) {
      return [{ id: ID, problem: `seat ${String(seat)} holds no view` }];
    }
    return isDeepStrictEqual(held, openInformation(room, parts, seat, stateVersion))
      ? []
      : [{ id: ID, problem: `seat ${String(seat)}'s view differs from the match` }];
  });
}
