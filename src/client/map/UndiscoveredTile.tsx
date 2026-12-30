import type { ReactElement } from "react";
import { UNSEEN_MATERIAL } from "./UNSEEN_MATERIAL";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";

type Props = {
  readonly at: HexKey;
  readonly onChoose: (at: HexKey) => void;
};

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
      <meshBasicMaterial args={UNSEEN_MATERIAL} />
    </mesh>
  );
}
