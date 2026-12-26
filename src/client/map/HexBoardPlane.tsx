import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexBoard } from "./HexBoard";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import { heightOfBoard } from "./heightOfBoard";
import { hexBoardSvg } from "./hexBoardSvg";
import { BOARD_RENDER_ORDER } from "./BOARD_RENDER_ORDER";
import { useSvgTexture } from "./useSvgTexture";

type Props = {
  readonly board: HexBoard;
  readonly frontEdge: number;
  readonly width: number;
  readonly height: number;
  readonly tilt: number;
  readonly onChoose: (at: HexKey) => void;
};

export function HexBoardPlane({
  board,
  frontEdge,
  width,
  height,
  tilt,
  onChoose,
}: Props): ReactElement | null {
  const texture = useSvgTexture(hexBoardSvg(board));
  const drawnHeight = heightOfBoard(board);
  const depth = (width * drawnHeight) / BOARD_WIDTH;
  const middle = (width * (BOARD_HEIGHT - drawnHeight / 2)) / BOARD_WIDTH;
  if (texture === null) {
    return null;
  }
  return (
    <group position={[0, height, frontEdge]} rotation={[-Math.PI / 2 + tilt, 0, 0]}>
      <mesh
        position={[0, middle, 0]}
        renderOrder={BOARD_RENDER_ORDER}
        onClick={(event) => {
          event.stopPropagation();
          onChoose(board.at);
        }}
      >
        <planeGeometry args={[width, depth]} />
        <meshBasicMaterial
          key={texture.id}
          map={texture}
          transparent
          depthTest={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
