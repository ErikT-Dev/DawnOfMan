import type { EventCard } from "../shared/EventCard";
import type { LoseUnitChoice } from "../shared/LoseUnitChoice";
import type { Seat } from "../shared/Seat";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import type { PlayerCount } from "./PlayerCount";

export type GivenMatch = {
  readonly players?: PlayerCount;
  readonly seed?: number;
  readonly round?: number;
  readonly turn?: Seat;
  readonly hexes?: ReadonlyArray<GivenHex>;
  readonly tribes?: Readonly<Partial<Record<Seat, GivenTribe>>>;
  readonly deckInPlay?: number;
  readonly cardRow?: ReadonlyArray<number>;
  readonly decks?: Readonly<Partial<Record<string, ReadonlyArray<number>>>>;
  readonly cardsTaken?: number;
  readonly discards?: ReadonlyArray<number>;
  readonly events?: ReadonlyArray<EventCard>;
  readonly eventDeck?: ReadonlyArray<EventCard>;
  readonly clockMs?: number;
  readonly pending?: LoseUnitChoice;
};
