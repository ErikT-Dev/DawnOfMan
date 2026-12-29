type PictureBox = {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  readonly pixelsPerUnit: number;
};

const WORN_SPOTS =
  '<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="9"/>' +
  '<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 5 0 0 0 -0.75"/>' +
  '<feComposite in="SourceGraphic" operator="in"/>';

export function wornPictureSvg(box: PictureBox, content: string): string {
  const { left, top, width, height, pixelsPerUnit } = box;
  const size = `width="${String(width * pixelsPerUnit)}" height="${String(height * pixelsPerUnit)}"`;
  const region = `x="${String(left)}" y="${String(top)}" width="${String(width)}" height="${String(height)}"`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" ${size} viewBox="${[left, top, width, height].join(" ")}">`,
    `<filter id="worn" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB" ${region}>`,
    WORN_SPOTS,
    `</filter><g filter="url(#worn)">${content}</g></svg>`,
  ].join("");
}
