import { seaGround } from "../finish/sea_ground.mjs";
import { colour } from "../paint/brush.mjs";
import { scatter } from "../paint/scatter.mjs";
import { isInsideTile } from "../paint/tile_edge.mjs";

const FOAM = [196, 212, 200];
const FISH = [158, 164, 146];
const STEPS_IN_A_WAVE = 8;
const LONGEST_SWELL = 66;

const swell = (brush, random, { x, y }) => {
  const waves = random.pick([2, 3]);
  const length = random.between(14, LONGEST_SWELL / 3);
  const line = Array.from({ length: waves * STEPS_IN_A_WAVE + 1 }, (_, step) => {
    const along = step / STEPS_IN_A_WAVE;
    const within = along % 1;
    return [x + along * length, y - 2 * within * (1 - within) * length * 0.3];
  });
  brush.line(line, random.between(1.6, 2.6), colour(FOAM, 1, random.between(0.22, 0.44)));
};

const fish = (brush, random, { x, y, angle }) => {
  const rgba = colour(FISH, random.between(0.6, 1.05), 0.62);
  const [across, down] = [Math.cos(angle), Math.sin(angle)];
  const [tailX, tailY] = [x - across * 6, y - down * 6];
  brush.dab(x, y, { long: 6, short: 2.2, angle }, rgba);
  brush.fill(
    [
      [tailX, tailY],
      [tailX - 4.6 * across - 3 * down, tailY - 3],
      [tailX - 4.6 * across + 3 * down, tailY + 3],
    ],
    rgba,
  );
};

const swells = (random) => {
  const fits = (x, y) => isInsideTile(x + LONGEST_SWELL, y, 12);
  return scatter(random, { count: 10, gap: 44, margin: 16, fits }).map((spot) => ({
    y: spot.y,
    spot,
    draw: (brush) => swell(brush, spot.random, spot),
  }));
};

const shoals = (random) =>
  scatter(random, { count: random.pick([1, 1, 2]), gap: 130, margin: 58 }).map((spot) => {
    const angle = spot.random.between(-0.25, 0.25);
    return {
      y: spot.y,
      spot,
      leavesTheClearing: true,
      draw: (brush) => {
        for (let index = 0; index < 11; index++) {
          const x = spot.x + spot.random.between(-34, 34);
          const y = spot.y + spot.random.between(-14, 14);
          fish(brush, spot.random, { x, y, angle });
        }
      },
    };
  });

export const sea = {
  groundAt: seaGround,
  warmth: [1, 1, 1],
  thingsOf: (random) => {
    const [forSwells, forShoals] = [random.fork(), random.fork()];
    return [...swells(forSwells), ...shoals(forShoals)];
  },
};
