import { colour } from "../paint/brush.mjs";
import { PIGMENTS } from "./PIGMENTS.mjs";

const ARM_BEHIND = [
  [-4, -65, 5.4],
  [-15, -58, 4],
  [-20, -46, 3],
];
const FACE = [
  [2, -73, 5],
  [5, -79, 8],
  [7, -80, 7],
];
const HAIR = [
  [6, -85, 5],
  [0, -83, 7],
  [-4, -77, 6],
  [-7, -70, 2],
];
const WOLF_HOOD = [
  [-13, -70],
  [-10, -86],
  [-9, -98],
  [-3, -91],
  [1, -97],
  [5, -90],
  [13, -88],
  [22, -84],
  [21, -79.5],
  [11, -80.5],
  [3, -82],
  [-3, -77],
  [-6, -65],
];
const SHORT_CLOAK = [
  [-9, -70],
  [4, -72],
  [11, -64],
  [9, -50],
  [11, -37],
  [5, -33],
  [1, -37],
  [-4, -31],
  [-8, -36],
  [-14, -30],
  [-13, -46],
  [-12, -60],
];
const LONG_ROBE = [
  [-9, -70],
  [4, -72],
  [11, -64],
  [10, -48],
  [15, -26],
  [9, -19],
  [2, -23],
  [-6, -17],
  [-16, -20],
  [-14, -44],
  [-12, -60],
];
const FEATHERS = 9;

const limb = (path, style) => ({ kind: "limb", path, style });
const line = (points, width, style) => ({ kind: "line", points, width, style });
const shape = (points, style) => ({ kind: "shape", points, style });

const spearOf = ({ spear }) => {
  const [, [x, y]] = spear;
  const head = [
    [x - 4, y + 3],
    [x - 1, y - 14],
    [x + 4, y + 2],
  ];
  return [line(spear, 2.6, colour(PIGMENTS.spearWood)), shape(head, colour(PIGMENTS.flint))];
};

const pennantOf = ({ spear }, cloth) => {
  const [, [x, y]] = spear;
  const pennant = [
    [x + 1, y + 8],
    [x + 17, y + 16],
    [x + 13, y + 21],
    [x + 1, y + 16],
  ];
  return shape(pennant, colour(cloth, 1.3));
};

const weaponOf = ({ handle, head }, width) => [
  line(handle, width, colour(PIGMENTS.handleWood)),
  shape(head, colour(PIGMENTS.stone)),
];

const HELD_PARTS = {
  human: () => [],
  guard: (pose) => spearOf(pose),
  leader: (pose, cloth) => [...spearOf(pose), pennantOf(pose, cloth)],
  club: (pose) => weaponOf(pose.club, 3.4),
  axe: (pose) => weaponOf(pose.axe, 3.2),
};

const headdress = (cloth, sunkBy) =>
  Array.from({ length: FEATHERS }, (_, index) => {
    const angle = -2.95 + index * 0.27;
    const middleY = -82 + sunkBy;
    const quill = [1 + Math.cos(angle) * 8, middleY + Math.sin(angle) * 7];
    const tip = [1 + Math.cos(angle) * 28, middleY + Math.sin(angle) * 29];
    const style = index % 2 === 0 ? colour(PIGMENTS.paleBand) : colour(cloth, 1.25);
    return line([quill, tip], 4.6, style);
  });

const sunk = (points, { sunkBy }) => points.map(([x, y, ...rest]) => [x, y + sunkBy, ...rest]);

const headwearOf = (role, pose, cloth) => {
  if (role === "human") {
    return [];
  }
  return role === "leader"
    ? headdress(cloth, pose.sunkBy)
    : [shape(sunk(WOLF_HOOD, pose), colour(PIGMENTS.pelt))];
};

export const robeOf = (role, pose) =>
  sunk(role === "leader" ? LONG_ROBE : SHORT_CLOAK, pose).map(([x, y]) => [
    x,
    Math.min(pose.lowestHem, y),
  ]);

export const bodyPartsOf = (role, pose, cloth) => {
  const { skin, hair, hide } = PIGMENTS;
  const legInFront = limb(pose.legInFront, colour(skin, 1.05));
  const robe = shape(robeOf(role, pose), colour(role === "leader" ? cloth : hide));
  return [
    limb(pose.legBehind, colour(skin, 0.72)),
    ...HELD_PARTS[role](pose, cloth),
    limb(sunk(ARM_BEHIND, pose), colour(skin, 0.72)),
    limb(sunk(FACE, pose), colour(skin, 1.1)),
    limb(sunk(HAIR, pose), colour(hair)),
    ...headwearOf(role, pose, cloth),
    ...(pose.isLegOverRobe ? [robe, legInFront] : [legInFront, robe]),
    limb(pose.reachingArm, colour(skin, 1.15)),
  ];
};
