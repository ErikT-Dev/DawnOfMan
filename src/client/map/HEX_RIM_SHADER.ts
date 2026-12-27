export const HEX_RIM_SHADER = `
float rimOf(vec2 p) {
  return max(abs(p.x), max(abs(0.5 * p.x + 0.8660254 * p.y), abs(0.5 * p.x - 0.8660254 * p.y)));
}
`;
