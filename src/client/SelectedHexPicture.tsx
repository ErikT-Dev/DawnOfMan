import type { ReactElement } from "react";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { hexColourToken } from "./hexColourToken";
import { hexBoardsOf } from "./map/hexBoardsOf";
import { hexBoardSvg } from "./map/hexBoardSvg";
import { hexBoardText } from "./map/hexBoardText";
import { svgDataUrl } from "./map/svgDataUrl";

type Props = {
  readonly view: PlayerView;
  readonly hex: FaceUpHexView;
};

const PICTURE_WIDTH = 272;
const PICTURE_HEIGHT = 200;
const HEX_RADIUS = 95;

function hexOutline(): string {
  const centreX = PICTURE_WIDTH / 2;
  const centreY = PICTURE_HEIGHT / 2;
  return [0, 1, 2, 3, 4, 5]
    .map((corner) => {
      const angle = (Math.PI / 3) * corner;
      const x = centreX + HEX_RADIUS * Math.sin(angle);
      const y = centreY - HEX_RADIUS * Math.cos(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function SelectedHexPicture({ view, hex }: Props): ReactElement {
  const board = hexBoardsOf(view, null).find((candidate) => candidate.at === hex.at);
  return (
    <div className={styles["hexPicture"]}>
      <svg
        className={styles["hexShape"]}
        viewBox={`0 0 ${String(PICTURE_WIDTH)} ${String(PICTURE_HEIGHT)}`}
        aria-hidden="true"
      >
        <polygon points={hexOutline()} style={{ fill: `var(${hexColourToken(hex)})` }} />
      </svg>
      {board === undefined ? null : (
        <img
          className={styles["largeBoard"]}
          src={svgDataUrl(hexBoardSvg(board))}
          alt={hexBoardText(view, board)}
        />
      )}
    </div>
  );
}
