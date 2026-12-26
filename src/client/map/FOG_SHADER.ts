const PLACE = `
uniform vec2 area;
varying vec2 place;
`;

const VERTEX = `${PLACE}
void main() {
  place = vec2(position.x, -position.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const NOISE = `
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

const SWIRLS = `${PLACE}${NOISE}
void main() {
  vec2 drift = vec2(cloudAt(place * 0.5 + 1.2), cloudAt(place * 0.5 + 2.1));
  vec2 bent = place * 0.6 + 2.4 * drift;
  vec2 swirl = vec2(cloudAt(bent + 1.6), cloudAt(bent + 8.3));
  float fog = cloudAt(place * 0.7 + 2.6 * swirl);
  float wisps = cloudAt(place * 1.2 + 3.0 * swirl);
  gl_FragColor = vec4(drift, fog, wisps);
}`;

const FOG = `${PLACE}
uniform sampler2D swirls;
uniform sampler2D mask;
vec2 fromHexCentre(vec2 p) {
  float r = p.y / 1.5;
  float q = p.x / 1.7320508 - r * 0.5;
  vec3 cube = vec3(q, -q - r, r);
  vec3 near = floor(cube + 0.5);
  vec3 off = abs(near - cube);
  if (off.x > off.y && off.x > off.z) {
    near.x = -near.y - near.z;
  } else if (off.y <= off.z) {
    near.z = -near.x - near.y;
  }
  return p - vec2(1.7320508 * (near.x + near.z * 0.5), 1.5 * near.z);
}
float rimOf(vec2 p) {
  return max(abs(p.x), max(abs(0.5 * p.x + 0.8660254 * p.y), abs(0.5 * p.x - 0.8660254 * p.y)));
}
void main() {
  vec4 swirl = texture2D(swirls, place / area + 0.5);
  float covered = texture2D(mask, (place + (swirl.xy - 0.5) * 0.4) / area + 0.5).r;
  float alpha = smoothstep(0.15, 0.52, covered + (swirl.z - 0.5) * 0.26);
  vec3 colour = mix(vec3(0.10, 0.12, 0.17), vec3(0.29, 0.34, 0.42), smoothstep(0.25, 0.7, swirl.z));
  colour = mix(colour, vec3(0.60, 0.66, 0.72), 0.55 * smoothstep(0.52, 0.78, swirl.w));
  colour = mix(colour, vec3(0.72, 0.77, 0.80), 0.5 * (1.0 - smoothstep(0.35, 0.8, covered)) * alpha);
  float line = 1.0 - smoothstep(0.0, 0.05, abs(rimOf(fromHexCentre(place)) - 0.866));
  colour = mix(colour, vec3(0.70, 0.76, 0.80), line * 0.22 * smoothstep(0.75, 0.95, covered + 0.15));
  gl_FragColor = vec4(colour, alpha * 0.99);
}`;

export const FOG_SHADER = { vertex: VERTEX, swirls: SWIRLS, fog: FOG } as const;
