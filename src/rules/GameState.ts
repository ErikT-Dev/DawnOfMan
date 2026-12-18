import type { EventCard } from "../shared/EventCard";
import type { Seat } from "../shared/Seat";
import type { WaitingChoice } from "../shared/WaitingChoice";
import type { AttackAwaitingEscape } from "./AttackAwaitingEscape";
import type { EndOfTurnStep } from "./EndOfTurnStep";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";

export type GameState = {
  readonly round: number;
  readonly turn: Seat;
  readonly hexes: ReadonlyArray<MapHex>;
  readonly tribes: ReadonlyArray<Tribe>;
  readonly decks: ReadonlyArray<ReadonlyArray<number>>;
  readonly deckInPlay: number;
  readonly cardRow: ReadonlyArray<number>;
  readonly discards: ReadonlyArray<number>;
  readonly cardsTaken: number;
  readonly events: ReadonlyArray<EventCard>;
  readonly eventDeck: ReadonlyArray<EventCard>;
  readonly eventDiscards: ReadonlyArray<EventCard>;
  readonly eventShuffleSeed: number;
  readonly waitingChoice: WaitingChoice | null;
  readonly queuedChoices: ReadonlyArray<WaitingChoice>;
  readonly attackAwaitingEscape: AttackAwaitingEscape | null;
  readonly endOfTurnStepsLeft: ReadonlyArray<EndOfTurnStep> | null;
  readonly winners: ReadonlyArray<Seat> | null;
};
