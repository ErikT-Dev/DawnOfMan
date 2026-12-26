import { useMemo, type ReactElement } from "react";
import type { MeshBasicMaterialParameters } from "three";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { readDesignToken } from "../readDesignToken";
import type { TileToChoose } from "../TileToChoose";
import { TILE_TOP } from "./TILE_TOP";
import { TILE_GLOW_RENDER_ORDER } from "./TILE_GLOW_RENDER_ORDER";
import { OVERLAY_BLENDING } from "./OVERLAY_BLENDING";

type Props = {
  readonly at: HexKey;
  readonly tone: TileToChoose["tone"];
  readonly isSettled: boolean;
  readonly isPicked: boolean;
};

const TONE_TOKENS = { gold: "--colour-tile-choice", pale: "--colour-selection" } as const;
const RIM = 0.95;
const RIM_INSIDE_SETTLEMENT_OUTLINE = 0.86;
const RING_WIDTH = 0.1;
const PICKED_RING_WIDTH = 0.16;
const FILL_OPACITY = 0.2;
const PICKED_FILL_OPACITY = 0.34;
const HEIGHT = TILE_TOP + 0.05;
const POINT_UP = Math.PI / 2;

function glowMaterial(colour: string, opacity: number): [MeshBasicMaterialParameters] {
  return [{ ...OVERLAY_BLENDING, color: colour, opacity, depthTest: false, toneMapped: false }];
}

export function TileGlow({ at, tone, isSettled, isPicked }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  const rim = isSettled ? RIM_INSIDE_SETTLEMENT_OUTLINE : RIM;
  const inside = rim - (isPicked ? PICKED_RING_WIDTH : RING_WIDTH);
  const materials = useMemo(() => {
    const colour = readDesignToken(TONE_TOKENS[tone]);
    return {
      ring: glowMaterial(colour, 1),
      fill: glowMaterial(colour, isPicked ? PICKED_FILL_OPACITY : FILL_OPACITY),
    };
  }, [isPicked, tone]);
  return (
    <group position={[x, HEIGHT, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh renderOrder={TILE_GLOW_RENDER_ORDER}>
        <circleGeometry args={[inside, 6, POINT_UP]} />
        <meshBasicMaterial args={materials.fill} />
      </mesh>
      <mesh renderOrder={TILE_GLOW_RENDER_ORDER}>
        <ringGeometry args={[inside, rim, 6, 1, POINT_UP]} />
        <meshBasicMaterial args={materials.ring} />
      </mesh>
    </group>
  );
}
