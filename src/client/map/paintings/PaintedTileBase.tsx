import { useMemo, type ReactElement } from "react";
import { readDesignToken } from "../../readDesignToken";

const HEIGHT = 0.09;

export function PaintedTileBase(): ReactElement {
  const colour = useMemo(() => readDesignToken("--colour-painted-tile-base"), []);
  return (
    <mesh position={[0, HEIGHT, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[1, 6, Math.PI / 2]} />
      <meshBasicMaterial color={colour} toneMapped={false} />
    </mesh>
  );
}
