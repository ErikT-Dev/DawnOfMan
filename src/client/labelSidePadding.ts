const PER_RADIUS = 0.25;
const NONE_AT_RADIUS = 24;

export function labelSidePadding(hexRadius: number, most: string): string {
  return `min(${most}, ${String((hexRadius - NONE_AT_RADIUS) * PER_RADIUS)}px)`;
}
