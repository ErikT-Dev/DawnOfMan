import { colour, SOOT } from "../paint/brush.mjs";
import { PIGMENTS } from "./PIGMENTS.mjs";
import { robeOf } from "./bodyParts.mjs";

const HOODED = ["guard", "club", "axe"];
const FULL_TURN = 2 * Math.PI;

const times = (count, draw) => Array.from({ length: count }).forEach(() => draw());

const bandAt = (left, middle, right, y) => [
  [-left, y],
  [-2, y + middle],
  [right, y],
];

const cloth = ({ figure, random, role, tribe, pose }) => {
  const { sunkBy } = pose;
  const isLeader = role === "leader";
  const strands = isLeader ? tribe.cloth : PIGMENTS.hideStrands;
  times(90, () => {
    const y = random.between(-70, -18) + sunkBy;
    const x = random.between(-14, 12);
    const brightness = (x < -2 ? 0.66 : 1.05) * random.between(0.65, 1.35);
    const end = [x - random.between(0, 1.6), y + random.between(3, 7)];
    figure.line([[x, y], end], random.between(0.7, 1.5), colour(strands, brightness, 0.8));
  });
  if (isLeader) {
    figure.line(bandAt(13, 4, 10, -46 + sunkBy), 4, colour(PIGMENTS.paleBand));
    figure.line(bandAt(15, 4, 14, -26 + sunkBy), 3, colour(PIGMENTS.paleBand));
    return;
  }
  figure.line(bandAt(13, 4, 11, -52 + sunkBy), 9, colour(tribe.cloth, 1.2));
  figure.line(bandAt(13, 3, 11, -40 + sunkBy), 3, colour(tribe.cloth, 1.05));
};

const wolfHood = ({ figure, random, pose }) => {
  const { sunkBy } = pose;
  times(26, () => {
    const x = random.between(-10, 9);
    const y = -87 + sunkBy + random.between(-3, 7) * (x > 3 ? 0.5 : 1);
    const end = [x - random.between(3, 6), y + random.between(1, 3)];
    const style = colour(PIGMENTS.peltStrands, random.between(0.6, 1.35), 0.8);
    figure.line([[x, y], end], random.between(1, 1.8), style);
  });
  figure.dab(8, -86 + sunkBy, { long: 1.3, short: 1.3 }, colour(SOOT));
  figure.dab(21, -82.5 + sunkBy, { long: 1.9, short: 1.7 }, colour(SOOT));
};

const spotsOnStone = ({ figure, random }, [middleX, middleY], reach) => {
  times(16, () => {
    const angle = random.between(0, FULL_TURN);
    const away = random.between(0, 0.75) * reach;
    const isInShade = Math.cos(angle - 0.8) > 0;
    const brightness = isInShade ? random.between(0.55, 0.8) : random.between(1, 1.25);
    figure.dab(
      middleX + Math.cos(angle) * away,
      middleY + Math.sin(angle) * away,
      { long: random.between(1.4, 3), short: random.between(0.8, 1.5), angle },
      colour(PIGMENTS.stoneSpots, brightness, 0.7),
    );
  });
};

const furOnShoulders = ({ figure, random, pose }) => {
  times(26, () => {
    const x = random.between(-13, 11);
    const y = -68 + Math.abs(x) * 0.35 + pose.sunkBy;
    const strand = [
      [x, y + random.between(-3, 2)],
      [x + random.between(-3, 3), y + random.between(4, 9)],
    ];
    const style = colour(PIGMENTS.shoulderFur, random.between(0.55, 1.4));
    figure.line(strand, random.between(1.6, 2.8), style);
  });
};

const shield = ({ figure, random, tribe, pose }) => {
  const [x, y] = pose.shield;
  figure.dab(x, y, { long: 15, short: 18.5 }, colour(PIGMENTS.bone, pose.outlineBrightness));
  figure.dab(x, y, { long: 13.4, short: 17 }, colour(SOOT));
  figure.dab(x, y, { long: 11.6, short: 15 }, colour(tribe.cloth, 1.12));
  times(26, () => {
    const angle = random.between(0, FULL_TURN);
    const away = random.between(0, 0.85);
    figure.dab(
      x + Math.cos(angle) * 11 * away,
      y + Math.sin(angle) * 14 * away,
      { long: 3, short: 1.2, angle },
      colour(tribe.cloth, random.between(0.7, 1.4), 0.6),
    );
  });
  const mark = [
    [x - 6, y + 4],
    [x, y - 7],
    [x + 6, y + 4],
  ];
  figure.line(mark, 2.6, colour(PIGMENTS.paleBand));
};

const necklace = ({ figure, pose }) => {
  const beads = [
    [-9, -67 + pose.sunkBy],
    [-2, -62 + pose.sunkBy],
    [8, -63 + pose.sunkBy],
  ];
  figure.line(beads, 3.4, colour(PIGMENTS.necklace));
};

const TRIMMINGS_OF_ROLE = {
  human: () => undefined,
  leader: () => undefined,
  guard: necklace,
  club: (person) => {
    const { middle, strap } = person.pose.club;
    spotsOnStone(person, middle, 8);
    person.figure.line(strap, 2.6, colour(PIGMENTS.strap));
    furOnShoulders(person);
    necklace(person);
  },
  axe: (person) => {
    spotsOnStone(person, person.pose.axe.middle, 6);
    furOnShoulders(person);
    shield(person);
  },
};

export const paintTrimmings = (person) => {
  const { figure, role, pose } = person;
  figure.within(robeOf(role, pose), () => cloth(person));
  if (HOODED.includes(role)) {
    wolfHood(person);
  }
  TRIMMINGS_OF_ROLE[role](person);
};
