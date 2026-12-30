const TILE_WIDTH = 320;
const ROW_HEIGHT = 237.6;

const tile = (name, column, row) => ({
  name,
  x: (column + (row % 2 === 0 ? 0 : 0.5)) * TILE_WIDTH,
  y: row * ROW_HEIGHT,
});

const LAND_BEHIND = [
  tile("highlands-2-clear", -2, -1),
  tile("shrublands-3-clear", -1, -1),
  tile("taiga-1-clear", 0, -1),
  tile("meadows-2-clear", -1, 0),
  tile("meadows-1-clear", 0, 0),
  tile("forest-1-clear", 1, 0),
];
const LAND_IN_FRONT = [
  tile("shrublands-2-clear", -2, 1),
  tile("meadows-4-clear", -1, 1),
  tile("meadows-5-clear", 0, 1),
  tile("wetlands-2-clear", 1, 1),
];

const LAND = [...LAND_BEHIND, ...LAND_IN_FRONT];
const CITY = { name: "city", x: 0, y: 0, isOfTribe: true };

const people = (name, x, y, size) => ({ name, x, y, size, isOfTribe: true });

export const WINNER_SCENES = {
  winner: {
    frame: { left: -390, top: -142, width: 780, height: 270 },
    pixelWidth: 780,
    parts: [...LAND, CITY, people("leader", -312, 42, 1), people("warrior", 312, 42, 1)],
  },
  "winner-beside": {
    frame: { left: -165, top: -148, width: 330, height: 300 },
    pixelWidth: 396,
    parts: [...LAND, CITY, people("leader", -88, 138, 0.8), people("warrior", 92, 138, 0.8)],
  },
};
