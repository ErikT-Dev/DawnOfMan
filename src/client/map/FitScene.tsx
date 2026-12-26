import { useThree } from "@react-three/fiber";
import type { ReactElement, ReactNode } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { MapCamera } from "./MapCamera";
import type { MapRoom } from "./MapRoom";
import { scenePlaceOf } from "./scenePlaceOf";

type Props = {
  readonly hexes: ReadonlyArray<HexKey>;
  readonly tilt: number;
  readonly camera: MapCamera;
  readonly room: MapRoom | null;
  readonly children: ReactNode;
};

export function FitScene({ hexes, tilt, camera, room, children }: Props): ReactElement {
  const width = useThree((three) => three.size.width);
  const height = useThree((three) => three.size.height);
  const wholeCanvas = { width, height, offset: { x: 0, y: 0 } };
  const { scale, x, z } = scenePlaceOf(hexes, tilt, camera, room ?? wholeCanvas);
  return (
    <group scale={scale} position={[x, 0, z]}>
      {children}
    </group>
  );
}
