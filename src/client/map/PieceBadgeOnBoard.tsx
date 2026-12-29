import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { badgeIconSvg } from "./badgeIconSvg";
import { BOARD_RENDER_ORDER } from "./BOARD_RENDER_ORDER";
import { PaintingPlane } from "./PaintingPlane";
import { badgePaintingNameOf } from "./paintings/badgePaintingNameOf";
import type { MapPaintings } from "./paintings/MapPaintings";
import { PAINTER_UNIT } from "./paintings/PAINTER_UNIT";
import { PAINTING_FRAMES } from "./paintings/PAINTING_FRAMES";
import type { PieceBadge } from "./PieceBadge";
import { PlainPlane } from "./PlainPlane";
import { SvgPlane } from "./SvgPlane";
import { UNSEEN_MATERIAL } from "./UNSEEN_MATERIAL";

type Props = {
  readonly badge: PieceBadge;
  readonly seat: Seat;
  readonly at: HexKey;
  readonly paintings: MapPaintings | null;
  readonly place: readonly [number, number];
  readonly onChoose: (at: HexKey) => void;
};

const { width, height, pointX, pointY } = PAINTING_FRAMES.badge;
const SIZE = [width * PAINTER_UNIT, height * PAINTER_UNIT] as const;
const PLAIN_SIZE = [50 * PAINTER_UNIT, 50 * PAINTER_UNIT] as const;
const RIGHT_OF_STONE = (width / 2 - pointX) * PAINTER_UNIT;
const BELOW_STONE = (height / 2 - pointY) * PAINTER_UNIT;
const RENDER_ORDER = BOARD_RENDER_ORDER + 1;
const ICON_RENDER_ORDER = RENDER_ORDER + 0.01;

export function PieceBadgeOnBoard(props: Props): ReactElement {
  const { badge, seat, at, paintings, place, onChoose } = props;
  const [x, y] = place;
  const painting = paintings?.[badgePaintingNameOf(badge.isTapped, seat)] ?? null;
  return (
    <group position={[x + RIGHT_OF_STONE, y - BELOW_STONE, 0]}>
      {painting === null ? (
        <PlainPlane
          colourToken={badge.isTapped ? "--colour-board-daub" : playerColourToken(seat)}
          size={PLAIN_SIZE}
          renderOrder={RENDER_ORDER}
        />
      ) : (
        <PaintingPlane painting={painting} size={SIZE} renderOrder={RENDER_ORDER} />
      )}
      <SvgPlane svg={badgeIconSvg(badge, seat)} size={SIZE} renderOrder={ICON_RENDER_ORDER} />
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
