import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { exhaustionCounterSvg } from "./exhaustionCounterSvg";
import { badgePaintingNameOf } from "./paintings/badgePaintingNameOf";
import type { MapPaintings } from "./paintings/MapPaintings";
import { StoneOnBoard } from "./StoneOnBoard";

type Props = {
  readonly seat: Seat;
  readonly at: HexKey;
  readonly paintings: MapPaintings | null;
  readonly place: readonly [number, number];
  readonly onChoose: (at: HexKey) => void;
};

const SIZE_BESIDE_BADGES = 1.06;

export function ExhaustionCounterOnBoard(props: Props): ReactElement {
  const { seat, at, paintings, place, onChoose } = props;
  return (
    <StoneOnBoard
      at={at}
      painting={paintings?.[badgePaintingNameOf(false, seat)] ?? null}
      plainColourToken={playerColourToken(seat)}
      icon={exhaustionCounterSvg(seat)}
      place={place}
      scale={SIZE_BESIDE_BADGES}
      onChoose={onChoose}
    />
  );
}
