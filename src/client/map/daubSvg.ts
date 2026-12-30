type Daub = {
  readonly centreX: number;
  readonly centreY: number;
  readonly radiusX: number;
  readonly radiusY: number;
  readonly colour: string;
};

const CORNERS = 28;

export function daubSvg({ centreX, centreY, radiusX, radiusY, colour }: Daub): string {
  const points = Array.from({ length: CORNERS }, (...[, index]) => {
    const angle = (2 * Math.PI * index) / CORNERS;
    const reach = 1 + 0.06 * Math.sin(3 * angle + centreX) + 0.045 * Math.sin(7 * angle + centreX);
    const x = centreX + radiusX * reach * Math.cos(angle);
    const y = centreY + radiusY * reach * Math.sin(angle);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `<polygon points="${points.join(" ")}" fill="${colour}"/>`;
}
