import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import type { PieceBadge } from "./PieceBadge";
import { BOARD_RENDER_ORDER } from "./BOARD_RENDER_ORDER";
import { pieceBadgeSvg } from "./pieceBadgeSvg";
import { useSvgTexture } from "./useSvgTexture";

type Props = {
  readonly badge: PieceBadge;
  readonly seat: Seat;
  readonly at: HexKey;
  readonly position: readonly [number, number, number];
  readonly size: number;
  readonly onChoose: (at: HexKey) => void;
};

export function PieceBadgeSprite({
  badge,
  seat,
  at,
  position,
  size,
  onChoose,
}: Props): ReactElement | null {
  const texture = useSvgTexture(pieceBadgeSvg(badge, seat));
  if (texture === null) {
    return null;
  }
  return (
    <sprite
      position={position}
      scale={[size, size, 1]}
      renderOrder={BOARD_RENDER_ORDER + 1}
      onClick={(event) => {
        event.stopPropagation();
        onChoose(at);
      }}
    >
      <spriteMaterial key={texture.id} map={texture} depthTest={false} toneMapped={false} />
    </sprite>
  );
}
