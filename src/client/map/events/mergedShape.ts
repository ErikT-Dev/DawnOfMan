import {
  BufferAttribute,
  Color,
  Euler,
  Matrix4,
  Quaternion,
  Vector3,
  type BufferGeometry,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { ShapePart } from "./ShapePart";

function placedPart({ shape, colour, place, turn, size }: ShapePart): BufferGeometry {
  const placed = shape.index === null ? shape.clone() : shape.toNonIndexed();
  placed.applyMatrix4(
    new Matrix4().compose(
      new Vector3(...place),
      new Quaternion().setFromEuler(new Euler(...turn)),
      new Vector3(...size),
    ),
  );
  const channels = new Color(colour).toArray();
  const corners = [...Array(placed.getAttribute("position").count).keys()];
  const colours = new Float32Array(corners.flatMap(() => channels));
  return placed.setAttribute("color", new BufferAttribute(colours, channels.length));
}

export function mergedShape(parts: ReadonlyArray<ShapePart>): BufferGeometry {
  return mergeGeometries(parts.map(placedPart));
}
