export const NOISE_SHADER = `
float hashOf(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float valueNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 inside = fract(p);
  inside = inside * inside * (3.0 - 2.0 * inside);
  return mix(
    mix(hashOf(cell), hashOf(cell + vec2(1.0, 0.0)), inside.x),
    mix(hashOf(cell + vec2(0.0, 1.0)), hashOf(cell + vec2(1.0, 1.0)), inside.x),
    inside.y);
}
float cloudAt(vec2 p) {
  float sum = 0.0;
  float share = 0.5;
  for (int octave = 0; octave < 5; octave++) {
    sum += share * valueNoise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    share *= 0.5;
  }
  return sum;
}
`;
