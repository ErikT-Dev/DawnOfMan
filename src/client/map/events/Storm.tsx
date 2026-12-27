import { useMemo, type ReactElement } from "react";
import { Color, Vector4, type MeshLambertMaterialParameters } from "three";
import { TILE_TOP } from "../TILE_TOP";
import { EVENT_RENDER_ORDERS } from "./EVENT_RENDER_ORDERS";
import { EventOverlay } from "./EventOverlay";
import type { EventTile } from "./EventTile";
import { eventVersionAt } from "./eventVersionAt";
import type { Lightning } from "./Lightning";
import { STORM_VERSIONS } from "./STORM_VERSIONS";
import { stormCloudsShape } from "./stormCloudsShape";
import { TILE_TURNS } from "./TILE_TURNS";

type Props = {
  readonly tile: EventTile;
};

const FLOOR_HEIGHT = TILE_TOP + 0.04;
const SKY_HEIGHT = 0.3;

function boltUniform(bolt: Lightning | null): { readonly value: Vector4 } {
  return {
    value:
      bolt === null
        ? new Vector4(0, 0, 0, 0)
        : new Vector4(bolt.from[0], bolt.from[1], bolt.turn, bolt.length),
  };
}

function cloudMaterial(glow: number): [MeshLambertMaterialParameters] {
  const emissive = new Color(0.012 + glow * 0.16, 0.009 + glow * 0.13, 0.026 + glow * 0.22);
  return [{ vertexColors: true, emissive, flatShading: true }];
}

export function Storm({ tile }: Props): ReactElement {
  const { at, clearRim } = tile;
  const storm = eventVersionAt(at, STORM_VERSIONS);
  const floor = useMemo(
    () => ({
      seed: { value: storm.seed },
      glow: { value: storm.glow },
      rim: { value: clearRim },
    }),
    [storm, clearRim],
  );
  const sky = useMemo(
    () => ({
      seed: { value: storm.seed },
      slant: { value: storm.rainSlant },
      dryShare: { value: storm.dryShare },
      mainBolt: boltUniform(storm.mainBolt),
      sideBolt: boltUniform(storm.sideBolt),
    }),
    [storm],
  );
  const clouds = useMemo(() => stormCloudsShape(storm.seed, clearRim), [storm, clearRim]);
  const cloudParts = useMemo(() => cloudMaterial(storm.glow), [storm]);
  return (
    <>
      <EventOverlay
        shader="stormFloor"
        uniforms={floor}
        height={FLOOR_HEIGHT}
        turn={TILE_TURNS.flat}
        renderOrder={EVENT_RENDER_ORDERS.stormFloor}
      />
      <mesh geometry={clouds} renderOrder={EVENT_RENDER_ORDERS.stormClouds}>
        <meshLambertMaterial args={cloudParts} />
      </mesh>
      <EventOverlay
        shader="stormSky"
        uniforms={sky}
        height={SKY_HEIGHT}
        turn={TILE_TURNS.facingCamera}
        renderOrder={EVENT_RENDER_ORDERS.behindPieces}
      />
    </>
  );
}
