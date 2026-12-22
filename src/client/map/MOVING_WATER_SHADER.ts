export const MOVING_WATER_SHADER = {
  declarations: `
uniform float waterTime;
uniform float waterLift;
uniform float waterRimFade;
float waterWaveAt(vec2 at, float time) {
  return 0.5 + 0.25 * (sin(at.x * 2.3 + at.y * 0.9 + time * 1.2) + sin(at.y * 1.9 - at.x * 1.1 + time * 0.9));
}
float hexRimOf(vec2 at) {
  return max(abs(at.x), max(abs(0.5 * at.x + 0.8660254 * at.y), abs(0.5 * at.x - 0.8660254 * at.y)));
}
`,
  displacement: `
float waterWeight = smoothstep(0.05, 0.15, color.b - color.r)
  * (1.0 - waterRimFade * smoothstep(0.78, 0.84, hexRimOf(position.xz)));
vec2 waterAt = (modelMatrix * vec4(position, 1.0)).xz;
transformed.y += waterLift * waterWeight * waterWaveAt(waterAt, waterTime);
`,
} as const;
