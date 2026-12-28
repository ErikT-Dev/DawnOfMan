import type { ReactElement } from "react";
import { useSvgTexture } from "./useSvgTexture";

type Props = {
  readonly svg: string;
  readonly size: readonly [number, number];
  readonly renderOrder: number;
};

export function SvgPlane({ svg, size, renderOrder }: Props): ReactElement | null {
  const texture = useSvgTexture(svg);
  if (texture === null) {
    return null;
  }
  return (
    <mesh renderOrder={renderOrder}>
      <planeGeometry args={[...size]} />
      <meshBasicMaterial
        key={texture.id}
        map={texture}
        transparent
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}
