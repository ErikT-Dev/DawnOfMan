import { CAMERA_TILT } from "./CAMERA_TILT";
import { HEX_RIM_SHADER } from "./HEX_RIM_SHADER";
import { NOISE_SHADER } from "./NOISE_SHADER";
import { PAINTER_UNIT } from "./paintings/PAINTER_UNIT";

const HALF_A_TILE = Math.sqrt(3) / 2 / PAINTER_UNIT;

const VERTEX = `
varying vec2 place;
void main() {
  place = vec2(position.x, -position.y) / ${PAINTER_UNIT.toFixed(6)};
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = `${HEX_RIM_SHADER}${NOISE_SHADER}
uniform vec2 centre;
uniform vec3 line;
uniform vec3 light;
uniform float inset;
uniform float lineWidth;
uniform float reach;
uniform float strength;
uniform float fill;
varying vec2 place;
float falling(float full, float none, float value) {
  return 1.0 - smoothstep(full, none, value);
}
void main() {
  float reachOutside = inset > 0.0 ? 9.0 : 26.0;
  float straight = ${HALF_A_TILE.toFixed(1)} - rimOf(place) - inset;
  if (straight < -reachOutside - 5.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec2 p = (centre / ${PAINTER_UNIT.toFixed(6)} + place) * vec2(1.0, ${Math.cos(CAMERA_TILT).toFixed(5)});
  float inside = straight + 9.0 * (cloudAt(p / vec2(26.0, 22.0) + 70.0) - 0.48);
  float grain = 0.62 * valueNoise(p / vec2(7.0, 6.0)) + 0.32 * valueNoise(p / vec2(3.4, 3.0));
  float lick = 0.8 + 0.5 * (cloudAt(p / vec2(38.0, 30.0) + 3.0) - 0.48);
  float halo = inside < 0.0
    ? 0.5 * pow(smoothstep(-reachOutside, 0.0, inside), 2.0)
    : pow(falling(0.0, reach, inside), 1.6);
  float glow = (halo * strength + (inside > 0.0 ? fill : 0.0)) * lick;
  float stroke = 0.94 * smoothstep(-1.0, 2.5, inside) * falling(0.55 * lineWidth, lineWidth, inside);
  gl_FragColor = vec4(line * (0.86 + 0.3 * grain) * stroke + light * glow * (1.0 - stroke), stroke);
}`;

export const TORCH_SHADER = { vertex: VERTEX, fragment: FRAGMENT } as const;
