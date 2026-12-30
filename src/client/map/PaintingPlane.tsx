import type { ReactElement } from "react";
import type { MapPainting } from "./paintings/MapPainting";

type Props = {
  readonly painting: MapPainting | null;
  readonly size: readonly [number, number];
  readonly renderOrder: number;
};

export function PaintingPlane({ painting, size, renderOrder }: Props): ReactElement | null {
  return painting === null ? null : (
    <mesh material={painting.material} dispose={null} renderOrder={renderOrder}>
      <planeGeometry args={[...size]} />
    </mesh>
  );
}
