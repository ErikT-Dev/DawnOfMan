import type { EventCard } from "./EventCard";
import type { HexView } from "./HexView";
import type { OwnView } from "./OwnView";
import type { Seat } from "./Seat";
import type { Season } from "./Season";
import type { TribeView } from "./TribeView";
import type { WaitingChoice } from "./WaitingChoice";

export type PlayerView = {
  readonly seat: Seat;
  readonly stateVersion: number;
  readonly round: number;
  readonly season: Season;
  readonly turn: Seat;
  readonly hexes: ReadonlyArray<HexView>;
  readonly tribes: ReadonlyArray<TribeView>;
  readonly deckInPlay: number;
  readonly cardsTaken: number;
  readonly cardRow: ReadonlyArray<number>;
  readonly discards: ReadonlyArray<number>;
  readonly decksLeft: ReadonlyArray<number>;
  readonly events: ReadonlyArray<EventCard>;
  readonly eventDeckLeft: number;
  readonly winners: ReadonlyArray<Seat> | null;
  readonly gatheringOptions: ReadonlyArray<string>;
  readonly waitingChoice: WaitingChoice | null;
  readonly own: OwnView;
};
