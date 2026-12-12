import type { HexKey } from "../shared/HexKey";
import { pickAtRandom } from "./pickAtRandom";
import type { PlayerCount } from "./PlayerCount";
import type { Rng } from "./Rng";
import { START_LAYOUTS } from "./START_LAYOUTS";
import type { StartHexes } from "./StartHexes";
import type { StartLayout } from "./StartLayout";

const TURNS = 6;

function turnedAndMirrored(at: HexKey, turns: number, isMirrored: boolean): HexKey {
  const [q = 0, r = 0] = at.split(",").map(Number);
  const start: readonly [number, number] = isMirrored ? [r, q] : [q, r];
  const [turnedQ, turnedR] = Array.from(Array(turns).keys()).reduce<readonly [number, number]>(
    ([fromQ, fromR]) => [-fromR, fromQ + fromR],
    start,
  );
  return `${turnedQ},${turnedR}`;
}

export function drawStartLayout(players: PlayerCount, rng: Rng): StartLayout {
  const layout = pickAtRandom(START_LAYOUTS[players], rng) ?? [];
  const turns = Math.floor(rng() * TURNS);
  const isMirrored = rng() < 0.5;
  return layout.map(
    ([near, far]): StartHexes => [
      turnedAndMirrored(near, turns, isMirrored),
      turnedAndMirrored(far, turns, isMirrored),
    ],
  );
}
