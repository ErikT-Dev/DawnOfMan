import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import { BOARD_PICTURE } from "./BOARD_PICTURE";
import { BOARD_RENDER_ORDER } from "./BOARD_RENDER_ORDER";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import { eventBorderSvg } from "./eventBorderSvg";
import type { HexBoard } from "./HexBoard";
import { hexBoardSvg } from "./hexBoardSvg";
import type { MapModelPart } from "./MapModelPart";
import { SvgPlane } from "./SvgPlane";
import { UNSEEN_MATERIAL } from "./UNSEEN_MATERIAL";

type Props = {
  readonly board: HexBoard;
  readonly painting: MapModelPart | null;
  readonly frontEdge: number;
  readonly width: number;
  readonly height: number;
  readonly tilt: number;
  readonly onChoose: (at: HexKey) => void;
};

const LAYER_STEP = 0.01;

export function HexBoardPlane(props: Props): ReactElement {
  const { board, painting, frontEdge, width, height, tilt, onChoose } = props;
  const unit = width / BOARD_WIDTH;
  const size = [BOARD_PICTURE.width * unit, BOARD_PICTURE.height * unit] as const;
  return (
    <group position={[0, height, frontEdge]} rotation={[-Math.PI / 2 + tilt, 0, 0]}>
      <group position={[0, (BOARD_HEIGHT / 2) * unit, 0]}>
        {board.eventSpot === null ? null : (
          <SvgPlane
            svg={eventBorderSvg(board.eventSpot)}
            size={size}
            renderOrder={BOARD_RENDER_ORDER - LAYER_STEP}
          />
        )}
        {painting === null ? null : (
          <mesh material={painting.material} dispose={null} renderOrder={BOARD_RENDER_ORDER}>
            <planeGeometry args={[...size]} />
          </mesh>
        )}
        <SvgPlane
          svg={hexBoardSvg(board)}
          size={size}
          renderOrder={BOARD_RENDER_ORDER + LAYER_STEP}
        />
        <mesh
          onClick={(event) => {
            event.stopPropagation();
            onChoose(board.at);
          }}
        >
          <planeGeometry args={[width, BOARD_HEIGHT * unit]} />
          <meshBasicMaterial args={UNSEEN_MATERIAL} />
        </mesh>
      </group>
    </group>
  );
}
