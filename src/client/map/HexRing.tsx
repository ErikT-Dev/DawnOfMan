import type { ReactElement } from "react";

type Props = {
  readonly radius: number;
  readonly width: number;
  readonly height: number;
  readonly colour: string;
};

export function HexRing({ radius, width, height, colour }: Props): ReactElement {
  return (
    <mesh position={[0, height, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - width, radius, 6, 1, Math.PI / 2]} />
      <meshBasicMaterial color={colour} toneMapped={false} />
    </mesh>
  );
}
