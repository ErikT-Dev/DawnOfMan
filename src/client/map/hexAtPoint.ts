import type { HexKey } from "../../shared/HexKey";

const HEX_WIDTH = Math.sqrt(3);
const HEX_ROW_HEIGHT = 1.5;

export function hexAtPoint(x: number, z: number): HexKey {
  const r = z / HEX_ROW_HEIGHT;
  const q = x / HEX_WIDTH - r / 2;
  const s = -q - r;
  const [nearQ, nearR, nearS] = [Math.round(q), Math.round(r), Math.round(s)];
  const [offQ, offR, offS] = [Math.abs(nearQ - q), Math.abs(nearR - r), Math.abs(nearS - s)];
  if (offQ > offR && offQ > offS) {
    return `${-nearR - nearS},${nearR}`;
  }
  return offR > offS ? `${nearQ},${-nearQ - nearS}` : `${nearQ},${nearR}`;
}
