import { actionChecksOf } from "../../src/rules/actionChecksOf.ts";
import { clockViewOf } from "../../src/rules/clockViewOf.ts";
import { comparePlaces } from "../../src/rules/comparePlaces.ts";
import { eventHintsOf } from "../../src/rules/eventHintsOf.ts";
import { eventSpotOf } from "../../src/rules/eventSpotOf.ts";
import { foodPricesOf } from "../../src/rules/foodPricesOf.ts";
import { gatheringOptionsOf } from "../../src/rules/gatheringOptionsOf.ts";
import { hasFoodTypeTech } from "../../src/rules/hasFoodTypeTech.ts";
import { hexEffectOf } from "../../src/rules/hexEffectOf.ts";
import { isHexInSight } from "../../src/rules/isHexInSight.ts";
import { hexForagedBy } from "../../src/rules/hexForagedBy.ts";
import { isPlentyChoiceHex } from "../../src/rules/isPlentyChoiceHex.ts";
import { learningsOf } from "../../src/rules/learningsOf.ts";
import { namedTechEffectsOf } from "../../src/rules/namedTechEffectsOf.ts";
import { overflowingForagesOf } from "../../src/rules/overflowingForagesOf.ts";
import { ownForageEffectOf } from "../../src/rules/ownForageEffectOf.ts";
import { ownPiecesOf } from "../../src/rules/ownPiecesOf.ts";
import { scoutedHexCountOf } from "../../src/rules/scoutedHexCountOf.ts";
import { scoutingViewOf } from "../../src/rules/scoutingViewOf.ts";
import { seasonOf } from "../../src/rules/seasonOf.ts";
import { stealPricesFor } from "../../src/rules/stealPricesFor.ts";
import { tileBonusesOf } from "../../src/rules/tileBonusesOf.ts";
import { tileChoicesOf } from "../../src/rules/tileChoicesOf.ts";
import { tribeViewOf } from "../../src/rules/tribeViewOf.ts";
import type { MapHex } from "../../src/rules/MapHex.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import type { RoomMatch } from "../../src/server/RoomMatch.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import type { OwnView } from "../../src/shared/OwnView.ts";
import { NO_OWN_VIEW } from "../../src/shared/NO_OWN_VIEW.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { InvariantFinding } from "./InvariantFinding.ts";
import { isSameData } from "./isSameData.ts";

const ID = "views-show-open-information";

type SeatlessParts = {
  readonly hexesInPlaceOrder: ReadonlyArray<MapHex>;
  readonly tribes: ReadonlyArray<TribeView>;
};

function seatlessPartsOf(room: RoomMatch): SeatlessParts {
  return {
    hexesInPlaceOrder: room.state.hexes
      .filter(({ at, isFaceUp }) => isFaceUp || isHexInSight(room.state.hexes, at))
      .sort((first, second) => comparePlaces(first.at, second.at)),
    tribes: room.state.tribes.map((tribe) => tribeViewOf(tribe, room.state)),
  };
}

function ownInformation(room: RoomMatch, parts: SeatlessParts, viewer: Tribe | undefined): OwnView {
  if (viewer === undefined) {
    return NO_OWN_VIEW;
  }
  const named = namedTechEffectsOf(viewer);
  const effects = named.map(({ effect }) => effect);
  const forageEffects = effects.filter(({ kind }) => kind === "forage_bonus");
  const discoveredHexes = parts.hexesInPlaceOrder.filter(({ isFaceUp }) => isFaceUp);
  const discovered = discoveredHexes.map(({ at }) => at);
  const tileChoices = tileChoicesOf(room.state, viewer, discovered);
  const actionChecks = actionChecksOf(room.state, viewer, discovered, tileChoices, named);
  return {
    hexes: discoveredHexes.map((mapHex) => ({
      at: mapHex.at,
      effect: ownForageEffectOf(viewer, mapHex, room.state.hexes, forageEffects),
      hasFoodTypeTech: hasFoodTypeTech(forageEffects, mapHex),
    })),
    pieces: ownPiecesOf(viewer),
    learnings: learningsOf(viewer, named),
    stealPrices: stealPricesFor(viewer.seat, room.state.tribes),
    foodPrices: foodPricesOf(room.state, viewer, named),
    tileBonuses: tileBonusesOf(viewer, named, discoveredHexes, room.state.hexes),
    tileChoices,
    actionChecks,
    overflowingForages: overflowingForagesOf(room.state, viewer, actionChecks),
    eventHints: eventHintsOf(room.state, viewer, tileChoices),
    hexesPerScouting: scoutedHexCountOf(viewer),
    scouting: scoutingViewOf(room.state, viewer),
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
    takenBackCount: state.undoRecord.takenBackCount,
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
            eventSpot: eventSpotOf(state.events, mapHex),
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
    return isSameData(held, openInformation(room, parts, seat, stateVersion))
      ? []
      : [{ id: ID, problem: `seat ${String(seat)}'s view differs from the match` }];
  });
}
