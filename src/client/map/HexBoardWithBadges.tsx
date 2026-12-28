import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexBoard } from "./HexBoard";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import { HexBoardPlane } from "./HexBoardPlane";
import type { MapModelPart } from "./MapModelPart";
import { PieceBadgeSprite } from "./PieceBadgeSprite";

type Props = {
  readonly board: HexBoard;
  readonly painting: MapModelPart | null;
  readonly height: number;
  readonly onChoose: (at: HexKey) => void;
};

const BOARD_TILT = (25 * Math.PI) / 180;
const LARGE_BOARD = { width: 1.2, frontEdge: 0.55 };
const SMALL_BOARD = { width: 0.8, frontEdge: 0.72 };
const BADGE_SIZE = 0.3;
const BADGE_STEP = 0.32;
const BADGE_LIFT = 0.06;

export function HexBoardWithBadges({ board, painting, height, onChoose }: Props): ReactElement {
  const { width, frontEdge } = board.occupant === null ? LARGE_BOARD : SMALL_BOARD;
  const depth = (width * BOARD_HEIGHT) / BOARD_WIDTH;
  const backY = height + depth * Math.sin(BOARD_TILT) + BADGE_LIFT;
  const backZ = frontEdge - depth * Math.cos(BOARD_TILT);
  const seat = board.occupant;
  return (
    <>
      <HexBoardPlane
        board={board}
        painting={painting}
        frontEdge={frontEdge}
        width={width}
        height={height}
        tilt={BOARD_TILT}
        onChoose={onChoose}
      />
      {seat === null
        ? null
        : board.badges.map((badge, index) => (
            <PieceBadgeSprite
              key={badge.piece}
              badge={badge}
              seat={seat}
              at={board.at}
              position={[width / 2 - (board.badges.length - 1 - index) * BADGE_STEP, backY, backZ]}
              size={BADGE_SIZE}
              onChoose={onChoose}
            />
          ))}
    </>
  );
}
