import { useMemo, type ReactElement } from "react";
import { readDesignToken } from "../readDesignToken";

const SKY_STRENGTH = 0.85;
const SUN_STRENGTH = 4.2;
const SUN_POSITION = [-892, 337, 301] as const;

export function MapLights(): ReactElement {
  const sky = useMemo(() => readDesignToken("--colour-map-sky"), []);
  const sun = useMemo(() => readDesignToken("--colour-map-sun"), []);
  return (
    <>
      <ambientLight color={sky} intensity={SKY_STRENGTH * Math.PI} />
      <directionalLight position={SUN_POSITION} color={sun} intensity={SUN_STRENGTH} />
    </>
  );
}
