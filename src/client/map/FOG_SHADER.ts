import { CAMERA_TILT } from "./CAMERA_TILT";
import { FOG_MASK_REACH } from "./FOG_MASK_REACH";
import { HEX_RIM_SHADER } from "./HEX_RIM_SHADER";
import { NOISE_SHADER } from "./NOISE_SHADER";
import { PAINTER_UNIT } from "./paintings/PAINTER_UNIT";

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
void main() {
  vec2 p = painted(place);
  vec2 bend = vec2(cloudAt(p / vec2(210.0, 150.0) + 2.0), cloudAt(p / vec2(210.0, 150.0) + 50.0));
  float swirl = cloudAt(p / vec2(170.0, 105.0) + 3.4 * bend);
  float tongues = cloudAt(p / vec2(64.0, 54.0) + 5.0);
  float ragged = cloudAt(p / vec2(20.0, 17.0) + 31.0);
  float drift = cloudAt(p / vec2(90.0, 80.0) + 60.0);
  gl_FragColor = vec4(tongues, ragged, swirl, drift);
}`;

const FOG = `${PLACE}${HEX_RIM_SHADER}${NOISE_SHADER}
uniform sampler2D swirls;
uniform sampler2D mask;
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
float outsideOf(sampler2D shape, vec2 p) {
  float reach = ${(2 * FOG_MASK_REACH).toFixed(2)} / ${PAINTER_UNIT.toFixed(6)};
  return (0.5 - texture2D(shape, p / area + 0.5).r) * reach;
}
vec3 tornFog(float swirl, float grain) {
  vec3 colour = mix(vec3(0.065, 0.077, 0.115), vec3(0.145, 0.169, 0.224), smoothstep(0.3, 0.54, swirl));
  colour = mix(colour, vec3(0.26, 0.29, 0.34), 0.85 * smoothstep(0.5, 0.68, swirl));
  colour = mix(colour, vec3(0.05, 0.06, 0.095), 0.55 * falling(0.002, 0.013, abs(swirl - 0.485)));
  colour = mix(colour, vec3(0.34, 0.375, 0.43), 0.3 * falling(0.002, 0.012, abs(swirl - 0.6)));
  float seam = falling(0.003, 0.018, abs(rimOf(fromHexCentre(place)) - 0.866));
  colour = mix(colour, vec3(0.36, 0.39, 0.44), seam * 0.3 * smoothstep(0.22, 0.42, grain));
  return colour * (0.86 + 0.3 * grain);
}
void main() {
  vec4 noise = texture2D(swirls, place / area + 0.5);
  vec2 p = painted(place);
  float grain = 0.62 * valueNoise(p / vec2(7.0, 6.0)) + 0.32 * valueNoise(p / vec2(3.4, 3.0));
  float swirl = noise.b;
  float fromFog = outsideOf(mask, place);
  float driftedFromFog = outsideOf(mask, place + (noise.ar - 0.48) * 0.34);
  float onLand = falling(4.0, 34.0, outsideOf(landMask, place));
  float tongue = 30.0 * smoothstep(0.42, 0.68, noise.r + 0.25 * (swirl - 0.48));
  float ragged = fromFog - 5.0 - tongue + 18.0 * (noise.g - 0.48);
  float tight = 0.55 * falling(-10.0, 20.0, ragged)
    + 0.45 * falling(-5.0, 7.0, ragged + 11.0 * (grain - 0.47));
  float swirled = driftedFromFog - 16.0 + 74.0 * (swirl - 0.49);
  float loose = 0.58 * falling(-10.0, 44.0, swirled)
    + 0.42 * falling(3.0, 15.0, swirled + 13.0 * (grain - 0.47));
  float fog = mix(loose, tight, onLand);
  float shade = mix(0.5 * falling(0.0, 62.0, driftedFromFog), 0.3 * falling(0.0, 26.0, fromFog), onLand);
  float alpha = fog + (1.0 - fog) * shade;
  gl_FragColor = vec4(tornFog(swirl, grain) * fog / max(alpha, 0.001), alpha);
}`;

export const FOG_SHADER = { vertex: VERTEX, swirls: SWIRLS, fog: FOG } as const;
