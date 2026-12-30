const STEPS = 16;

export const createFigure = (brush, { x: middleX, y: middleY, size }) => {
  const placed = (points) => points.map(([x, y]) => [middleX + x * size, middleY + y * size]);
  const limb = (path, extra, style) => {
    for (let joint = 0; joint < path.length - 1; joint++) {
      for (let step = 0; step <= STEPS; step++) {
        const [x, y, thickness] = path[joint].map(
          (value, axis) => value + ((path[joint + 1][axis] - value) * step) / STEPS,
        );
        const radius = (thickness / 2 + extra) * size;
        brush.dab(middleX + x * size, middleY + y * size, { long: radius, short: radius }, style);
      }
    }
  };
  const line = (points, width, style) => brush.line(placed(points), width * size, style);
  const fill = (points, style) => brush.fill(placed(points), style);
  const dab = (x, y, { long, short, angle }, style) => {
    const [[placedX, placedY]] = placed([[x, y]]);
    brush.dab(placedX, placedY, { long: long * size, short: short * size, angle }, style);
  };
  const within = (points, draw) => brush.within(placed(points), draw);
  return { limb, line, fill, dab, within };
};
