import type { ReactElement } from "react";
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
  readonly width: number;
  readonly onChoose: (at: HexKey) => void;
};

const LAYER_STEP = 0.01;

export function HexBoardPlane(props: Props): ReactElement {
  const { board, paintings, width, onChoose } = props;
  const unit = width / BOARD_WIDTH;
  const size = [BOARD_PICTURE.width * unit, BOARD_PICTURE.height * unit] as const;
  const layers = boardLayersOf(board);
  return (
    <>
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
    </>
  );
}
