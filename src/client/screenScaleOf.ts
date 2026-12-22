const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

export function screenScaleOf(width: number, height: number): number {
  return Math.max(1, Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT));
}
