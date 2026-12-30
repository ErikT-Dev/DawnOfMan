import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import { ExhaustionCounterOnBoard } from "./ExhaustionCounterOnBoard";
import type { HexBoard } from "./HexBoard";
import { HexBoardPlane } from "./HexBoardPlane";
import type { MapPaintings } from "./paintings/MapPaintings";
import { PieceBadgeOnBoard } from "./PieceBadgeOnBoard";

type Props = {
  readonly at: HexKey;
  readonly board: HexBoard | null;
  readonly exhaustedBy: Seat | null;
  readonly paintings: MapPaintings | null;
  readonly height: number;
  readonly onChoose: (at: HexKey) => void;
};

const BOARD_TILT = (25 * Math.PI) / 180;
const LARGE_BOARD = { width: 1.2, frontEdge: 0.55, counterInset: 0.022 };
const SMALL_BOARD = { width: 0.8, frontEdge: 0.72, counterInset: -0.032 };
const BADGE_STEP = 0.32;
const BADGE_INSET = 0.01;
const BADGE_LIFT = 0.027;
const COUNTER_LIFT = 0.011;

export function HexBoardWithStones(props: Props): ReactElement {
  const { at, board, exhaustedBy, paintings, height, onChoose } = props;
  const seat = board?.occupant ?? null;
  const { width, frontEdge, counterInset } = seat === null ? LARGE_BOARD : SMALL_BOARD;
  const halfHeight = (width * BOARD_HEIGHT) / BOARD_WIDTH / 2;
  const shared = { at, paintings, onChoose };
  return (
    <group position={[0, height, frontEdge]} rotation={[-Math.PI / 2 + BOARD_TILT, 0, 0]}>
      <group position={[0, halfHeight, 0]}>
        {board === null ? null : (
          <HexBoardPlane board={board} paintings={paintings} width={width} onChoose={onChoose} />
        )}
        {board === null || seat === null
          ? null
          : board.badges.map((badge, index) => (
              <PieceBadgeOnBoard
                key={badge.piece}
                {...shared}
                badge={badge}
                seat={seat}
                place={[
                  width / 2 - BADGE_INSET - (board.badges.length - 1 - index) * BADGE_STEP,
                  halfHeight + BADGE_LIFT,
                ]}
              />
            ))}
        {exhaustedBy === null ? null : (
          <ExhaustionCounterOnBoard
            {...shared}
            seat={exhaustedBy}
            place={[-width / 2 + counterInset, halfHeight + COUNTER_LIFT]}
          />
        )}
      </group>
    </group>
  );
}
