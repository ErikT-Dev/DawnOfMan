import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexBoard } from "./HexBoard";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import { HexBoardPlane } from "./HexBoardPlane";
import type { MapPaintings } from "./paintings/MapPaintings";
import { PieceBadgeOnBoard } from "./PieceBadgeOnBoard";

type Props = {
  readonly board: HexBoard;
  readonly paintings: MapPaintings | null;
  readonly height: number;
  readonly onChoose: (at: HexKey) => void;
};

const BOARD_TILT = (25 * Math.PI) / 180;
const LARGE_BOARD = { width: 1.2, frontEdge: 0.55 };
const SMALL_BOARD = { width: 0.8, frontEdge: 0.72 };
const BADGE_STEP = 0.32;
const BADGE_INSET = 0.01;
const BADGE_LIFT = 0.027;

export function HexBoardWithBadges(props: Props): ReactElement {
  const { board, paintings, height, onChoose } = props;
  const { width, frontEdge } = board.occupant === null ? LARGE_BOARD : SMALL_BOARD;
  const badgesUp = (width * BOARD_HEIGHT) / BOARD_WIDTH / 2 + BADGE_LIFT;
  const seat = board.occupant;
  return (
    <HexBoardPlane
      board={board}
      paintings={paintings}
      frontEdge={frontEdge}
      width={width}
      height={height}
      tilt={BOARD_TILT}
      onChoose={onChoose}
    >
      {seat === null
        ? null
        : board.badges.map((badge, index) => (
            <PieceBadgeOnBoard
              key={badge.piece}
              badge={badge}
              seat={seat}
              at={board.at}
              paintings={paintings}
              place={[
                width / 2 - BADGE_INSET - (board.badges.length - 1 - index) * BADGE_STEP,
                badgesUp,
              ]}
              onChoose={onChoose}
            />
          ))}
    </HexBoardPlane>
  );
}
