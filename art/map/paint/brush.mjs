export const SOOT = [17, 15, 14];

const LAYERS = ["things", "shade", "glow", "pools"];

const createLayer = ({ width, height, centreX, centreY, scale }) => {
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.lineCap = "round";
  context.lineJoin = "round";
  context.scale(scale, scale);
  context.translate(centreX, centreY);
  return context;
};

export const colour = (rgb, brightness = 1, alpha = 1) => {
  const parts = rgb.map((value) => Math.round(Math.max(0, Math.min(255, value * brightness))));
  return `rgba(${parts.join(",")},${alpha})`;
};

const trace = (context, points) => {
  context.beginPath();
  points.forEach(([x, y], index) => (index === 0 ? context.moveTo(x, y) : context.lineTo(x, y)));
};

export const closed = (points) => [...points, points[0]];

export const createBrush = (frame) => {
  const layers = Object.fromEntries(LAYERS.map((name) => [name, createLayer(frame)]));
  const { things, shade } = layers;
  const fill = (points, style, context = things) => {
    trace(context, points);
    context.closePath();
    context.fillStyle = style;
    context.fill();
  };
  const line = (points, width, style, context = things) => {
    trace(context, points);
    context.strokeStyle = style;
    context.lineWidth = width;
    context.stroke();
  };
  const dab = (x, y, { long, short, angle = 0 }, style, context = things) => {
    context.fillStyle = style;
    context.beginPath();
    context.ellipse(x, y, long, short, angle, 0, 7);
    context.fill();
  };
  const shadow = (x, y, long, short, strength = 0.6) => {
    dab(x + long * 0.35, y + 2, { long, short, angle: 0.06 }, `rgba(0,0,0,${strength})`, shade);
  };
  const within = (points, draw) => {
    things.save();
    trace(things, points);
    things.closePath();
    things.clip();
    draw();
    things.restore();
  };
  return { frame, layers, fill, line, dab, shadow, within };
};
