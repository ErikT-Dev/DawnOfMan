import { WALL_SIZE } from "../WALL_SIZE.mjs";

export const paintWaves = (layer, random, count) => {
  layer.save();
  layer.strokeStyle = "#fff";
  layer.lineWidth = 3.4;
  for (let wave = 0; wave < count; wave++) {
    const x = random() * WALL_SIZE.width;
    const y = random() * WALL_SIZE.height;
    const crests = 3 + Math.trunc(random() * 4);
    const length = 30 + random() * 16;
    layer.globalAlpha = 0.55 + random() * 0.3;
    layer.beginPath();
    layer.moveTo(x, y);
    for (let crest = 0; crest < crests; crest++) {
      const end = [x + length * (crest + 1), y + 2 * Math.sin(crest + wave)];
      layer.quadraticCurveTo(x + length * (crest + 0.5), y + 14, ...end);
    }
    layer.stroke();
  }
  layer.restore();
};
