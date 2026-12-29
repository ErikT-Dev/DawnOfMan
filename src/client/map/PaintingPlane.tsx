import type { ReactElement } from "react";
import type { MapModelPart } from "./MapModelPart";

type Props = {
  readonly painting: MapModelPart | null;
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
