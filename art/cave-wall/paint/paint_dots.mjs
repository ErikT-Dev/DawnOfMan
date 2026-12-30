export const paintDots = (layer, random, { x, y, count, across, down, radius }) => {
  layer.save();
  layer.fillStyle = "#fff";
  for (let dot = 0; dot < count; dot++) {
    const place = [x + across * dot + random() * 3, y + down * dot + random() * 3];
    const radii = [radius * (0.8 + 0.4 * random()), radius * (0.8 + 0.4 * random())];
    layer.beginPath();
    layer.ellipse(...place, ...radii, 0, 0, 7);
    layer.fill();
  }
  layer.restore();
};
