import type { ReactElement } from "react";
import styles from "./PlayerIconImage.module.css";

type Props = {
  readonly id: string;
  readonly size: "small" | "medium" | "large";
  readonly seed: number;
};

const ROUGHNESS = {
  small: { edge: 0.22, shift: 1.6, stone: 0.12, relief: 0.8 },
  medium: { edge: 0.2, shift: 2, stone: 0.09, relief: 1.1 },
  large: { edge: 0.13, shift: 4, stone: 0.045, relief: 2.2 },
} as const;

export function StoneFilter({ id, size, seed }: Props): ReactElement {
  const { edge, shift, stone, relief } = ROUGHNESS[size];
  return (
    <svg className={styles["filter"]}>
      <filter id={id} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency={edge} numOctaves="3" seed={seed} />
        <feDisplacementMap
          in="SourceGraphic"
          scale={shift}
          xChannelSelector="R"
          yChannelSelector="G"
          result="rough"
        />
        <feTurbulence type="fractalNoise" baseFrequency={stone} numOctaves="5" seed={seed} />
        <feDiffuseLighting surfaceScale={relief} diffuseConstant="0.7" lightingColor="#ffffff">
          <feDistantLight azimuth="235" elevation="45" />
        </feDiffuseLighting>
        <feComposite in="rough" operator="arithmetic" k1="2" />
        <feComposite in2="rough" operator="in" />
      </filter>
    </svg>
  );
}
