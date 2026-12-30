export const slabReliefOf = ({ width, height, centreX, centreY, scale }, outsideAt, look) => {
  const columns = width * scale;
  const rows = height * scale;
  const outside = new Float32Array(columns * rows);
  const relief = new Float32Array(columns * rows);
  for (let index = 0; index < outside.length; index++) {
    const x = (index % columns) / scale - centreX;
    const y = Math.floor(index / columns) / scale - centreY;
    outside[index] = outsideAt(x, y);
    relief[index] = look.reliefAt(x, y, outside[index]);
  }
  const lightAt = (index) => {
    const across = (relief[index + 1] ?? 0) - (relief[index - 1] ?? 0);
    const down = (relief[index + columns] ?? 0) - (relief[index - columns] ?? 0);
    return Math.max(0.42, Math.min(1.55, 1 + (across * 0.42 + down * 0.55) * look.contrast));
  };
  return { outside, lightAt };
};
