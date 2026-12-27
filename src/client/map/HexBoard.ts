import type { EventSpot } from "../../shared/EventSpot";
import type { ExtraType } from "../../shared/ExtraType";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import type { GameIconName } from "../icons/GameIconName";
import type { BoardAmount } from "./BoardAmount";
import type { PieceBadge } from "./PieceBadge";

export type HexBoard = {
  readonly at: HexKey;
  readonly extra: ExtraType;
  readonly working: GameIconName | null;
  readonly amounts: ReadonlyArray<BoardAmount>;
  readonly occupant: Seat | null;
  readonly badges: ReadonlyArray<PieceBadge>;
  readonly hasFoodTypeTech: boolean;
  readonly isHighlighted: boolean;
  readonly eventSpots: ReadonlyArray<EventSpot>;
};
