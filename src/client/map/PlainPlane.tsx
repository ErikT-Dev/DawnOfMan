import type { ReactElement } from "react";
import { readDesignToken } from "../readDesignToken";

type Props = {
  readonly colourToken: string;
  readonly size: readonly [number, number];
  readonly renderOrder: number;
};

export function PlainPlane({ colourToken, size, renderOrder }: Props): ReactElement {
  return (
    <mesh renderOrder={renderOrder}>
      <planeGeometry args={[...size]} />
      <meshBasicMaterial
        color={readDesignToken(colourToken)}
        transparent
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}
