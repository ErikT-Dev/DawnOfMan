import { useMemo, type ReactElement } from "react";
import type { MapModel } from "./MapModel";
import { tribeColouredModel } from "./tribeColouredModel";

type Props = {
  readonly model: MapModel;
  readonly tribeColour: string | null;
};

export function ModelMeshes({ model, tribeColour }: Props): ReactElement {
  const coloured = useMemo(
    () => (tribeColour === null ? model : tribeColouredModel(model, tribeColour)),
    [model, tribeColour],
  );
  return (
    <>
      {coloured.map((part) => (
        <mesh
          key={part.material.uuid}
          geometry={part.geometry}
          material={part.material}
          dispose={null}
        />
      ))}
    </>
  );
}
