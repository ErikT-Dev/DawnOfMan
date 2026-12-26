import type { ReactElement } from "react";
import type { MeshBasicMaterialParameters } from "three";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";

type Props = {
  readonly at: HexKey;
  readonly onChoose: (at: HexKey) => void;
};

const UNSEEN: [MeshBasicMaterialParameters] = [{ colorWrite: false, depthWrite: false }];

export function UndiscoveredTile({ at, onChoose }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  return (
    <mesh
      position={[x, 0, z]}
      onClick={(event) => {
        event.stopPropagation();
        onChoose(at);
      }}
    >
      <cylinderGeometry args={[1, 1, 0.2, 6]} />
      <meshBasicMaterial args={UNSEEN} />
    </mesh>
  );
}
