import { useMemo, type ReactElement } from "react";
import type { EventSpot } from "../../shared/EventSpot";
import { eventSpotColourToken } from "../eventSpotColourToken";
import { readDesignToken } from "../readDesignToken";

type Props = {
  readonly spot: EventSpot;
  readonly radius: number;
  readonly height: number;
};

const DASHES = 18;
const DASH_SHARE = 0.55;
const LINE_WIDTH = 0.07;
const OUTLINE_OPACITY = 0.6;
const DASH_ANGLES = [...Array(DASHES).keys()].map((index) => (index * 2 * Math.PI) / DASHES);

export function EventSpotOutline({ spot, radius, height }: Props): ReactElement {
  const colour = useMemo(() => readDesignToken(eventSpotColourToken(spot)), [spot]);
  const dashLength = ((2 * Math.PI) / DASHES) * DASH_SHARE;
  return (
    <group position={[0, height, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {DASH_ANGLES.map((angle) => (
        <mesh key={angle}>
          <ringGeometry args={[radius - LINE_WIDTH, radius, 3, 1, angle, dashLength]} />
          <meshBasicMaterial color={colour} transparent opacity={OUTLINE_OPACITY} />
        </mesh>
      ))}
    </group>
  );
}
