import type { ReactElement, ReactNode } from "react";
import type { HexKey } from "../../shared/HexKey";
import { playerColourToken } from "../playerColourToken";
import { BOARD_PICTURE } from "./BOARD_PICTURE";
import { BOARD_RENDER_ORDER } from "./BOARD_RENDER_ORDER";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import type { HexBoard } from "./HexBoard";
import { hexBoardSvg } from "./hexBoardSvg";
import { PaintingPlane } from "./PaintingPlane";
import { boardPaintingNameOf } from "./paintings/boardPaintingNameOf";
import { boardLayersOf } from "./paintings/boardLayersOf";
import type { MapPaintings } from "./paintings/MapPaintings";
import { PlainPlane } from "./PlainPlane";
import { SvgPlane } from "./SvgPlane";
import { UNSEEN_MATERIAL } from "./UNSEEN_MATERIAL";

type Props = {
  readonly board: HexBoard;
  readonly paintings: MapPaintings | null;
  readonly frontEdge: number;
  readonly width: number;
  readonly height: number;
  readonly tilt: number;
  readonly onChoose: (at: HexKey) => void;
  readonly children: ReactNode;
};

const LAYER_STEP = 0.01;

export function HexBoardPlane(props: Props): ReactElement {
  const { board, paintings, frontEdge, width, height, tilt, onChoose, children } = props;
  const unit = width / BOARD_WIDTH;
  const size = [BOARD_PICTURE.width * unit, BOARD_PICTURE.height * unit] as const;
  const layers = boardLayersOf(board);
  return (
    <group position={[0, height, frontEdge]} rotation={[-Math.PI / 2 + tilt, 0, 0]}>
      <group position={[0, (BOARD_HEIGHT / 2) * unit, 0]}>
        {paintings?.[boardPaintingNameOf(board.occupant)] === undefined ? (
          <PlainPlane
            colourToken={
              board.occupant === null ? "--colour-paper" : playerColourToken(board.occupant)
            }
            size={[width, BOARD_HEIGHT * unit]}
            renderOrder={BOARD_RENDER_ORDER + LAYER_STEP / 2}
          />
        ) : null}
        {layers.map((name, index) => (
          <PaintingPlane
            key={name}
            painting={paintings?.[name] ?? null}
            size={size}
            renderOrder={BOARD_RENDER_ORDER + index * LAYER_STEP}
          />
        ))}
        <SvgPlane
          svg={hexBoardSvg(board)}
          size={size}
          renderOrder={BOARD_RENDER_ORDER + layers.length * LAYER_STEP}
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
        {children}
      </group>
    </group>
  );
}
