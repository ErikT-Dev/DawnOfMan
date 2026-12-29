export const drawThings = (brush, things) =>
  [...things].sort((first, second) => first.y - second.y).forEach(({ draw }) => draw(brush));
