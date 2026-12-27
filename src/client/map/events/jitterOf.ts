export function jitterOf(seed: number): number {
  const spread = Math.sin(seed * 91.7 + 3.1) * 43758.5453;
  return spread - Math.floor(spread);
}
