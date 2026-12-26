import { useMemo, type ReactElement } from "react";
import { Color, LinearSRGBColorSpace } from "three";
import { eventGlowColourToken } from "../../eventGlowColourToken";
import { readDesignToken } from "../../readDesignToken";
import { TILE_TOP } from "../TILE_TOP";
import { EVENT_RENDER_ORDERS } from "./EVENT_RENDER_ORDERS";
import { EventOverlay } from "./EventOverlay";
import type { GlowingEventSpot } from "./GlowingEventSpot";
import { TILE_TURNS } from "./TILE_TURNS";

type Props = {
  readonly spot: GlowingEventSpot;
  readonly rim: number;
  readonly seed: number;
};

const GLOW_HEIGHT = TILE_TOP + 0.035;

export function EventGlow({ spot, rim, seed }: Props): ReactElement {
  const uniforms = useMemo(() => {
    const colour = readDesignToken(eventGlowColourToken(spot));
    return {
      tint: { value: new Color().setStyle(colour, LinearSRGBColorSpace) },
      rim: { value: rim },
      seed: { value: seed },
    };
  }, [spot, rim, seed]);
  return (
    <EventOverlay
      shader="glow"
      uniforms={uniforms}
      height={GLOW_HEIGHT}
      turn={TILE_TURNS.flat}
      renderOrder={EVENT_RENDER_ORDERS.glow}
    />
  );
}
