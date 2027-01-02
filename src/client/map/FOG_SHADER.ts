import { CAMERA_TILT } from "./CAMERA_TILT";
import { FOG_MASK_REACH } from "./FOG_MASK_REACH";
import { HEX_RIM_SHADER } from "./HEX_RIM_SHADER";
import { NOISE_SHADER } from "./NOISE_SHADER";
import { PAINTER_UNIT } from "./paintings/PAINTER_UNIT";

const FULL_UP_TO = -60;
const CLEAR_FROM = 91;
const JOIN_WIDTH = 2;
const MIDDLE_OF_THE_NOISE = 0.485;

const PLACE = `
uniform vec2 area;
varying vec2 place;
vec2 painted(vec2 p) {
  return p * vec2(1.0, ${Math.cos(CAMERA_TILT).toFixed(5)}) / ${PAINTER_UNIT.toFixed(6)};
}
`;

const VERTEX = `${PLACE}
void main() {
  place = vec2(position.x, -position.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const SWIRLS = `${PLACE}${NOISE_SHADER}
float smoothCloudAt(vec2 p) {
  mat2 finer = mat2(1.6, 1.2, -1.2, 1.6);
  return 0.55 * valueNoise(p) + 0.28 * valueNoise(finer * p) + 0.14 * valueNoise(finer * finer * p);
}
vec4 swirlsAt(vec2 at) {
  vec2 p = painted(at);
  vec2 across = p / vec2(210.0, 150.0);
  vec2 bend = vec2(smoothCloudAt(across + 2.0), smoothCloudAt(across + 50.0));
  float swirl = smoothCloudAt(p / vec2(170.0, 105.0) + 3.4 * bend);
  float tongues = cloudAt(p / vec2(64.0, 54.0) + 5.0);
  float ragged = cloudAt(p / vec2(20.0, 17.0) + 31.0);
  float drift = cloudAt(p / vec2(90.0, 80.0) + 60.0);
  return vec4(tongues, ragged, swirl, drift);
}
vec4 joined(vec4 here, vec4 there, float share) {
  vec4 middle = vec4(${MIDDLE_OF_THE_NOISE.toFixed(3)});
  vec4 both = (1.0 - share) * (here - middle) + share * (there - middle);
  return middle + both / length(vec2(1.0 - share, share));
}
void main() {
  vec2 side = area / 2.0;
  vec2 share = 0.5 * smoothstep(side - ${JOIN_WIDTH.toFixed(1)}, side, abs(place));
  vec2 opposite = place - area * sign(place);
  vec4 near = joined(swirlsAt(place), swirlsAt(vec2(opposite.x, place.y)), share.x);
  vec4 far = joined(swirlsAt(vec2(place.x, opposite.y)), swirlsAt(opposite), share.x);
  gl_FragColor = joined(near, far, share.y);
}`;

const FOG = `${PLACE}${HEX_RIM_SHADER}${NOISE_SHADER}
uniform sampler2D swirls;
uniform sampler2D discoveredMask;
uniform sampler2D landMask;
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
float falling(float full, float none, float value) {
  return 1.0 - smoothstep(full, none, value);
}
float insideOf(sampler2D shape, vec2 p) {
  float reach = ${(2 * FOG_MASK_REACH).toFixed(2)} / ${PAINTER_UNIT.toFixed(6)};
  return (texture2D(shape, p / area + 0.5).r - 0.5) * reach;
}
float strokeAlong(float swirl, float swirlStep, float drift, float fineness) {
  vec2 lane = vec2(swirl, drift * 0.4) * fineness;
  float isWideEnough = falling(0.25, 0.9, swirlStep * fineness);
  return (valueNoise(lane) - 0.5) * isWideEnough;
}
vec3 tornFog(float swirl, float swirlStep, float drift, float grain) {
  float broad = strokeAlong(swirl, swirlStep, drift, 28.0);
  float narrow = strokeAlong(swirl, swirlStep, drift + 7.0, 66.0);
  float tone = swirl + 0.13 * broad + 0.06 * narrow;
  vec3 colour = mix(vec3(0.06, 0.071, 0.107), vec3(0.142, 0.166, 0.22), smoothstep(0.3, 0.54, tone));
  colour = mix(colour, vec3(0.27, 0.3, 0.35), 0.85 * smoothstep(0.51, 0.7, tone));
  colour = mix(colour, vec3(0.05, 0.06, 0.095), 0.55 * falling(0.002, 0.008, abs(swirl - 0.485)));
  colour = mix(colour, vec3(0.05, 0.06, 0.095), 0.4 * smoothstep(0.24, 0.36, narrow) * smoothstep(0.42, 0.5, swirl));
  colour = mix(colour, vec3(0.38, 0.415, 0.47), 0.25 * smoothstep(0.2, 0.36, -narrow) * smoothstep(0.52, 0.6, swirl));
  float seam = falling(0.003, 0.018, abs(rimOf(fromHexCentre(place)) - 0.866));
  colour = mix(colour, vec3(0.36, 0.39, 0.44), seam * 0.22 * smoothstep(0.22, 0.42, grain));
  return colour * (0.86 + 0.3 * grain);
}
vec2 fogAndShade(vec4 noise, float fromFog, float grain) {
  float swirl = noise.b;
  float driftedFromFog = insideOf(discoveredMask, place + (noise.ar - 0.48) * 0.34);
  float onLand = falling(4.0, 34.0, -insideOf(landMask, place));
  float tongue = 30.0 * smoothstep(0.42, 0.68, noise.r + 0.25 * (swirl - 0.48));
  float ragged = fromFog - 5.0 - tongue + 18.0 * (noise.g - 0.48);
  float tight = 0.55 * falling(-10.0, 20.0, ragged)
    + 0.45 * falling(-5.0, 7.0, ragged + 11.0 * (grain - 0.47));
  float swirled = driftedFromFog - 16.0 + 74.0 * (swirl - 0.49);
  float loose = 0.58 * falling(-10.0, 44.0, swirled)
    + 0.42 * falling(3.0, 15.0, swirled + 13.0 * (grain - 0.47));
  float overWater = 0.5 * falling(0.0, 62.0, driftedFromFog);
  float overLand = 0.3 * falling(0.0, 26.0, fromFog);
  return vec2(mix(loose, tight, onLand), mix(overWater, overLand, onLand));
}
void main() {
  vec4 noise = texture2D(swirls, place / area + 0.5);
  float swirlStep = fwidth(noise.b);
  float fromFog = insideOf(discoveredMask, place);
  if (fromFog > ${CLEAR_FROM.toFixed(1)}) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec2 p = painted(place);
  float grain = 0.62 * valueNoise(p / vec2(7.0, 6.0)) + 0.32 * valueNoise(p / vec2(3.4, 3.0));
  vec2 cover = fromFog < ${FULL_UP_TO.toFixed(1)} ? vec2(1.0, 0.0) : fogAndShade(noise, fromFog, grain);
  float alpha = cover.x + (1.0 - cover.x) * cover.y;
  vec3 colour = tornFog(noise.b, swirlStep, noise.a, grain);
  gl_FragColor = vec4(colour * cover.x / max(alpha, 0.001), alpha);
}`;

export const FOG_SHADER = { vertex: VERTEX, swirls: SWIRLS, fog: FOG } as const;
