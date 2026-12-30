import { CAMERA_TILT } from "../CAMERA_TILT";
import { NOISE_SHADER } from "../NOISE_SHADER";
import { PAINTER_UNIT } from "./PAINTER_UNIT";
import { PAINTING_SHARPNESS } from "./PAINTING_SHARPNESS";

const UNITS_ACROSS = (1 / PAINTER_UNIT).toFixed(3);
const UNITS_DOWN = (Math.cos(CAMERA_TILT) / PAINTER_UNIT).toFixed(3);

const CRACK_WIDTH = 1.8;

const VERTEX = `
varying vec2 at;
varying vec2 place;
void main() {
  at = uv;
  place = position.xz * vec2(${UNITS_ACROSS}, ${UNITS_DOWN});
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = `${NOISE_SHADER}
uniform sampler2D painting;
uniform vec3 crack;
uniform float cracksFrom;
varying vec2 at;
varying vec2 place;
float soilAt(vec2 p) {
  return 0.5 * valueNoise(p) + 0.26 * valueNoise(2.03 * p + 17.3) + 0.135 * valueNoise(4.12 * p + 44.2);
}
void main() {
  vec4 painted = texture2D(painting, at, ${PAINTING_SHARPNESS});
  float brightness = dot(painted.rgb, vec3(0.32, 0.55, 0.13));
  vec3 grey = 0.9 * mix(painted.rgb, brightness * vec3(0.94, 0.87, 0.79), 0.8);
  float height = soilAt(place / vec2(58.0, 45.0) + cracksFrom);
  float pixelsAway = abs(height - 0.44) / max(fwidth(height), 0.0001);
  float pixelsWide = ${CRACK_WIDTH.toFixed(1)} / fwidth(place.x);
  float drawnWide = max(1.0, pixelsWide);
  float line = (1.0 - smoothstep(0.4 * drawnWide, drawnWide, pixelsAway)) * min(1.0, pixelsWide);
  gl_FragColor = vec4(mix(grey, crack * painted.a, 0.85 * line), painted.a);
}`;

export const EXHAUSTED_SHADER = { vertex: VERTEX, fragment: FRAGMENT } as const;
