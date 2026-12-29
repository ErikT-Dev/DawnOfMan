import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { badgeIconSvg } from "./badgeIconSvg";
import { badgePaintingNameOf } from "./paintings/badgePaintingNameOf";
import type { MapPaintings } from "./paintings/MapPaintings";
import type { PieceBadge } from "./PieceBadge";
import { StoneOnBoard } from "./StoneOnBoard";

type Props = {
  readonly badge: PieceBadge;
  readonly seat: Seat;
  readonly at: HexKey;
  readonly paintings: MapPaintings | null;
  readonly place: readonly [number, number];
  readonly onChoose: (at: HexKey) => void;
};

export function PieceBadgeOnBoard(props: Props): ReactElement {
  const { badge, seat, at, paintings, place, onChoose } = props;
  return (
    <StoneOnBoard
      at={at}
      painting={paintings?.[badgePaintingNameOf(badge.isTapped, seat)] ?? null}
      plainColourToken={badge.isTapped ? "--colour-board-daub" : playerColourToken(seat)}
      icon={badgeIconSvg(badge, seat)}
      place={place}
      onChoose={onChoose}
    />
  );
}
