import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import { BOARD_RENDER_ORDER } from "./BOARD_RENDER_ORDER";
import { PaintingPlane } from "./PaintingPlane";
import type { MapPainting } from "./paintings/MapPainting";
import { PAINTER_UNIT } from "./paintings/PAINTER_UNIT";
import { PAINTING_FRAMES } from "./paintings/PAINTING_FRAMES";
import { PlainPlane } from "./PlainPlane";
import { SvgPlane } from "./SvgPlane";
import { UNSEEN_MATERIAL } from "./UNSEEN_MATERIAL";

type Props = {
  readonly at: HexKey;
  readonly painting: MapPainting | null;
  readonly plainColourToken: string;
  readonly icon: string;
  readonly place: readonly [number, number];
  readonly scale?: number;
  readonly onChoose: (at: HexKey) => void;
};

const { width, height, pointX, pointY } = PAINTING_FRAMES.badge;
const SIZE = [width * PAINTER_UNIT, height * PAINTER_UNIT] as const;
const PLAIN_SIZE = [50 * PAINTER_UNIT, 50 * PAINTER_UNIT] as const;
const RIGHT_OF_STONE = (width / 2 - pointX) * PAINTER_UNIT;
const BELOW_STONE = (height / 2 - pointY) * PAINTER_UNIT;
const RENDER_ORDER = BOARD_RENDER_ORDER + 1;
const ICON_RENDER_ORDER = RENDER_ORDER + 0.01;

export function StoneOnBoard(props: Props): ReactElement {
  const { at, painting, plainColourToken, icon, place, scale = 1, onChoose } = props;
  const [x, y] = place;
  return (
    <group position={[x + scale * RIGHT_OF_STONE, y - scale * BELOW_STONE, 0]} scale={scale}>
      {painting === null ? (
        <PlainPlane colourToken={plainColourToken} size={PLAIN_SIZE} renderOrder={RENDER_ORDER} />
      ) : (
        <PaintingPlane painting={painting} size={SIZE} renderOrder={RENDER_ORDER} />
      )}
      <SvgPlane svg={icon} size={SIZE} renderOrder={ICON_RENDER_ORDER} />
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onChoose(at);
        }}
      >
        <planeGeometry args={[...SIZE]} />
        <meshBasicMaterial args={UNSEEN_MATERIAL} />
      </mesh>
    </group>
  );
}
