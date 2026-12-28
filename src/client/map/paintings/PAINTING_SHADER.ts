const SHARPER_BY_LEVELS = 0.6;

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
  gl_FragColor = texture2D(painting, at, -${SHARPER_BY_LEVELS.toFixed(2)});
}`;

export const PAINTING_SHADER = { vertex: VERTEX, fragment: FRAGMENT } as const;
