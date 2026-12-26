import { HEX_RIM_SHADER } from "../HEX_RIM_SHADER";
import { NOISE_SHADER } from "../NOISE_SHADER";

const VERTEX = `
varying vec2 place;
void main() {
  place = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const SHARED = `
uniform float seed;
varying vec2 place;
${NOISE_SHADER}${HEX_RIM_SHADER}`;

const GLOW = `${SHARED}
uniform vec3 tint;
uniform float rim;
void main() {
  vec2 p = vec2(place.x, -place.y);
  float r = rimOf(p);
  float cloud = cloudAt(p * 3.0 + seed);
  float band = smoothstep(rim - 0.17, rim, r + (cloud - 0.5) * 0.08);
  float line = smoothstep(rim - 0.045, rim - 0.02, r);
  float inside = 1.0 - smoothstep(rim - 0.012, rim, r);
  gl_FragColor = vec4(tint * (0.82 + 0.36 * cloud), inside * (band * 0.62 + line * 0.38));
}`;

const STORM_FLOOR = `${SHARED}
uniform float glow;
uniform float rim;
void main() {
  vec2 p = vec2(place.x, -place.y);
  float turn = seed * 2.52 + (1.0 - length(p)) * 2.2;
  vec2 q = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p;
  float cloud = cloudAt(q * 2.4 + seed);
  float wisps = cloudAt(q * 5.5 + seed + 3.0);
  vec3 colour = mix(
    vec3(0.05, 0.04, 0.075),
    vec3(0.27, 0.24, 0.34),
    smoothstep(0.28, 0.75, cloud * 0.6 + wisps * 0.4));
  colour += vec3(0.44, 0.38, 0.55) * glow * (0.25 + 0.9 * smoothstep(0.35, 0.7, cloud));
  gl_FragColor = vec4(colour, 0.97 * (1.0 - smoothstep(rim - 0.02, rim, rimOf(p))));
}`;

const STORM_SKY = `${SHARED}
uniform float slant;
uniform float dryShare;
uniform vec4 mainBolt;
uniform vec4 sideBolt;
float distanceToLine(vec2 p, vec2 from, vec2 to) {
  vec2 along = to - from;
  return length(p - from - along * clamp(dot(p - from, along) / dot(along, along), 0.0, 1.0));
}
float distanceToBolt(vec2 p, vec4 bolt, float boltSeed) {
  if (bolt.w < 0.01) {
    return 9.0;
  }
  float c = cos(bolt.z);
  float s = sin(bolt.z);
  vec2 q = p - bolt.xy;
  q = vec2(c * q.x + s * q.y, -s * q.x + c * q.y) * vec2(1.15, 1.0);
  float nearest = 9.0;
  vec2 from = vec2(0.0);
  for (int part = 1; part <= 5; part++) {
    float reached = float(part);
    vec2 to = vec2((hashOf(vec2(boltSeed, reached)) - 0.5) * 0.3, -bolt.w * reached / 5.0);
    nearest = min(nearest, distanceToLine(q, from, to));
    if (part == 3) {
      nearest = min(nearest, distanceToLine(q, to, to + vec2(0.16, -0.16)) + 0.006);
    }
    from = to;
  }
  return nearest;
}
float rainAt(vec2 p) {
  float across = (p.x + p.y * slant) * 17.0;
  float chance = hashOf(vec2(floor(across), seed));
  float drop = fract(p.y * 1.1 + seed * 26.1 + chance * 9.0);
  float streak = 1.0 - smoothstep(0.12, 0.36, abs(fract(across) - 0.5));
  float lowerEdge = abs(p.x) * 0.42;
  float room = (1.0 - smoothstep(0.74, 0.84, abs(p.x)))
    * smoothstep(lowerEdge - 0.86, lowerEdge - 0.66, p.y)
    * (1.0 - smoothstep(0.3, 0.62, p.y));
  return step(dryShare, chance) * smoothstep(0.35, 1.0, 1.0 - drop) * streak * room;
}
void main() {
  float d = min(
    distanceToBolt(place, mainBolt, seed),
    distanceToBolt(place, sideBolt, seed + 4.0));
  float core = 1.0 - smoothstep(0.034, 0.058, d);
  float halo = 0.5 * (1.0 - smoothstep(0.0, 0.26, d));
  float lightning = clamp(core + halo, 0.0, 1.0);
  vec3 bolt = mix(vec3(1.0, 0.86, 0.5), vec3(1.0, 0.94, 0.46), core);
  gl_FragColor = vec4(
    mix(vec3(0.72, 0.82, 0.95), bolt, lightning),
    max(rainAt(place) * 0.62, lightning));
}`;

export const EVENT_SHADERS = {
  vertex: VERTEX,
  glow: GLOW,
  stormFloor: STORM_FLOOR,
  stormSky: STORM_SKY,
} as const;
