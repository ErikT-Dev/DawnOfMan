import { useMemo, type ReactElement } from "react";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import { PAINTING_RENDER_ORDERS } from "./paintings/PAINTING_RENDER_ORDERS";
import { TILE_TOP } from "./TILE_TOP";

type Props = {
  readonly radius: number;
  readonly seat: Seat;
};

const WIDTH = 0.08;
const HEIGHT = TILE_TOP + 0.005;

export function SettlementOutline({ radius, seat }: Props): ReactElement {
  const colour = useMemo(() => readDesignToken(playerColourToken(seat)), [seat]);
  return (
    <mesh
      position={[0, HEIGHT, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={PAINTING_RENDER_ORDERS.outline}
    >
      <ringGeometry args={[radius - WIDTH, radius, 6, 1, Math.PI / 2]} />
      <meshBasicMaterial color={colour} toneMapped={false} />
    </mesh>
  );
}
