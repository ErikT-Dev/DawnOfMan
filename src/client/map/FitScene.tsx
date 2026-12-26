import { useThree } from "@react-three/fiber";
import type { ReactElement, ReactNode } from "react";
import type { HexKey } from "../../shared/HexKey";
import { fittedScaleOf } from "./fittedScaleOf";
import type { MapCamera } from "./MapCamera";
import type { MapRoom } from "./MapRoom";
import { spanOfHexes } from "./spanOfHexes";
import { WHOLE_FOG_MARGIN } from "./WHOLE_FOG_MARGIN";

type Props = {
  readonly hexes: ReadonlyArray<HexKey>;
  readonly tilt: number;
  readonly camera: MapCamera;
  readonly room: MapRoom | null;
  readonly children: ReactNode;
};

export function FitScene({ hexes, tilt, camera, room, children }: Props): ReactElement {
  const canvasWidth = useThree((three) => three.size.width);
  const canvasHeight = useThree((three) => three.size.height);
  const size = room ?? { width: canvasWidth, height: canvasHeight };
  const offsetX = room?.offset.x ?? 0;
  const offsetY = room?.offset.y ?? 0;
  const { across, down } = spanOfHexes(hexes);
  const scale = fittedScaleOf(hexes, WHOLE_FOG_MARGIN, tilt, size) * camera.zoom;
  const x = offsetX + camera.panX - across.middle * scale;
  const z = (offsetY + camera.panY) / Math.cos(tilt) - down.middle * scale;
  return (
    <group scale={scale} position={[x, 0, z]}>
      {children}
    </group>
  );
}
