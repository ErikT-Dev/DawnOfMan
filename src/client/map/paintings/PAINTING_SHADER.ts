import { PAINTING_SHARPNESS } from "./PAINTING_SHARPNESS";

const VERTEX = `
varying vec2 at;
void main() {
  at = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = `
uniform sampler2D painting;
varying vec2 at;
void main() {
  gl_FragColor = texture2D(painting, at, ${PAINTING_SHARPNESS});
}`;

export const PAINTING_SHADER = { vertex: VERTEX, fragment: FRAGMENT } as const;
