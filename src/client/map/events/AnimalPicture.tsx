import type { ReactElement } from "react";
import { DoubleSide, type MeshBasicMaterialParameters } from "three";
import { TILE_TOP } from "../TILE_TOP";
import { useSvgTexture } from "../useSvgTexture";
import { ANIMAL_DRAWINGS } from "./ANIMAL_DRAWINGS";
import { animalSvg } from "./animalSvg";
import { GroundShadow } from "./GroundShadow";
import type { PlacedAnimal } from "./PlacedAnimal";
import type { Plumage } from "./Plumage";
import { TILE_TURNS } from "./TILE_TURNS";

type Props = {
  readonly placed: PlacedAnimal;
  readonly plumage: Plumage;
  readonly renderOrder: number;
};

const SHADOW_DEPTH = 0.035;
const FEET_HEIGHT = TILE_TOP + 0.04;
const PICTURE: [MeshBasicMaterialParameters] = [
  { transparent: true, depthTest: false, depthWrite: false, side: DoubleSide, toneMapped: false },
];

export function AnimalPicture({ placed, plumage, renderOrder }: Props): ReactElement | null {
  const { animal, spot, facing, scale } = placed;
  const texture = useSvgTexture(animalSvg(animal, plumage));
  if (texture === null) {
    return null;
  }
  const [, , boxWidth, boxHeight] = ANIMAL_DRAWINGS[animal].box;
  const width = boxWidth * scale;
  const height = boxHeight * scale;
  const isFlying = animal === "bird-fly";
  return (
    <>
      <GroundShadow
        spot={{ x: spot.x, z: spot.z + (isFlying ? 0.12 : 0) }}
        size={[width * (isFlying ? 0.25 : 0.4), SHADOW_DEPTH]}
      />
      <group
        position={[spot.x, FEET_HEIGHT, spot.z + 0.02]}
        rotation={[TILE_TURNS.facingCamera, 0, 0]}
        scale={[facing === "left" ? -width : width, height, 1]}
      >
        <mesh position={[0, 0.5, 0]} renderOrder={renderOrder}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial key={texture.id} args={PICTURE} map={texture} />
        </mesh>
      </group>
    </>
  );
}
