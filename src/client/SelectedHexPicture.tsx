import { useId, type ReactElement, type Ref } from "react";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { PlayerView } from "../shared/PlayerView";
import { domesticationOnHex } from "./domesticationOnHex";
import styles from "./GameScreen.module.css";
import { HEX_PICTURE } from "./HEX_PICTURE";
import { hexColourToken } from "./hexColourToken";
import type { HexBoard } from "./map/HexBoard";
import { hexBoardsOf } from "./map/hexBoardsOf";
import { hexBoardSvg } from "./map/hexBoardSvg";
import { hexBoardText } from "./map/hexBoardText";
import { boardLayersOf } from "./map/paintings/boardLayersOf";
import { paintingFileOf } from "./map/paintings/paintingFileOf";
import { svgDataUrl } from "./map/svgDataUrl";
import { settlementOnHex } from "./settlementOnHex";
import { unitOnHex } from "./unitOnHex";

type Props = {
  readonly view: PlayerView;
  readonly hex: FaceUpHexView;
  readonly drawingRef: Ref<HTMLCanvasElement>;
};

type Corner = readonly [x: number, y: number];

const { width, height, hexWidth, hexHeight } = HEX_PICTURE;

const CORNERS: ReadonlyArray<Corner> = [0, 1, 2, 3, 4, 5].map((corner) => {
  const angle = (Math.PI / 3) * corner;
  return [
    (width + (hexWidth * Math.sin(angle)) / Math.sin(Math.PI / 3)) / 2,
    (height - hexHeight * Math.cos(angle)) / 2,
  ];
});

const OUTLINE = CORNERS.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

const CUT_TO_OUTLINE = `polygon(${CORNERS.map(
  ([x, y]) => `${((100 * x) / width).toFixed(2)}% ${((100 * y) / height).toFixed(2)}%`,
).join(", ")})`;

function boardBackgroundOf(board: HexBoard): string {
  return boardLayersOf(board)
    .map((name) => `url("${paintingFileOf(name)}")`)
    .reverse()
    .join(", ");
}

function boardClassOf(view: PlayerView, { at, occupant }: HexBoard): string {
  const isUnitBesideAnotherPiece =
    unitOnHex(view, at) !== null &&
    (settlementOnHex(view, at) !== null || domesticationOnHex(view, at) !== null);
  return [
    styles["largeBoard"],
    ...(occupant === null ? [] : [styles["boardUnderPiece"]]),
    ...(isUnitBesideAnotherPiece ? [styles["boardBesideUnit"]] : []),
  ].join(" ");
}

export function SelectedHexPicture({ view, hex, drawingRef }: Props): ReactElement {
  const roughEdgeId = useId();
  const board = hexBoardsOf(view, null).find((candidate) => candidate.at === hex.at);
  return (
    <div className={styles["hexPicture"]}>
      <canvas
        ref={drawingRef}
        className={styles["hexDrawing"]}
        style={{ backgroundColor: `var(${hexColourToken(hex)})`, clipPath: CUT_TO_OUTLINE }}
        aria-hidden="true"
      />
      <svg
        className={styles["hexShape"]}
        viewBox={`0 0 ${String(width)} ${String(height)}`}
        aria-hidden="true"
      >
        <filter id={roughEdgeId} colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="4" />
          <feDisplacementMap
            in="SourceGraphic"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <polygon points={OUTLINE} filter={`url(#${roughEdgeId})`} />
      </svg>
      {board === undefined ? null : (
        <img
          className={boardClassOf(view, board)}
          src={svgDataUrl(hexBoardSvg(board))}
          style={{ backgroundImage: boardBackgroundOf(board) }}
          alt={hexBoardText(view, board)}
        />
      )}
    </div>
  );
}
