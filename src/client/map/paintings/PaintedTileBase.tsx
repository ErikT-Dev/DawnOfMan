import { useMemo, type ReactElement } from "react";
import { readDesignToken } from "../../readDesignToken";

const HEIGHT = 0.18;

export function PaintedTileBase(): ReactElement {
  const colour = useMemo(() => readDesignToken("--colour-painted-tile-base"), []);
  return (
    <mesh>
      <cylinderGeometry args={[1, 1, HEIGHT, 6]} />
      <meshBasicMaterial color={colour} toneMapped={false} />
    </mesh>
  );
}
