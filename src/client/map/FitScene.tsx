import { useThree } from "@react-three/fiber";
import type { ReactElement, ReactNode } from "react";
import type { HexView } from "../../shared/HexView";
import { hexCentre } from "../hexCentre";
import type { MapCamera } from "./MapCamera";
import type { MapRoom } from "./MapRoom";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
  readonly tilt: number;
  readonly camera: MapCamera;
  readonly room: MapRoom | null;
  readonly children: ReactNode;
};

const HEX_MARGIN = 1.5;

function spanOf(values: ReadonlyArray<number>): { readonly middle: number; readonly size: number } {
  const lowest = Math.min(...values);
  const highest = Math.max(...values);
  return { middle: (lowest + highest) / 2, size: highest - lowest + 2 * HEX_MARGIN };
}

export function FitScene({ hexes, tilt, camera, room, children }: Props): ReactElement {
  const canvasWidth = useThree((three) => three.size.width);
  const canvasHeight = useThree((three) => three.size.height);
  const width = room?.width ?? canvasWidth;
  const height = room?.height ?? canvasHeight;
  const offsetX = room?.offset.x ?? 0;
  const offsetY = room?.offset.y ?? 0;
  const centres = hexes.map(({ at }) => hexCentre(at));
  const across = spanOf(centres.map(([x]) => x));
  const down = spanOf(centres.map(([, z]) => z));
  const fitted = Math.min(width / across.size, height / (down.size * Math.cos(tilt)));
  const scale = fitted * camera.zoom;
  const x = offsetX + camera.panX - across.middle * scale;
  const z = (offsetY + camera.panY) / Math.cos(tilt) - down.middle * scale;
  return (
    <group scale={scale} position={[x, 0, z]}>
      {children}
    </group>
  );
}
