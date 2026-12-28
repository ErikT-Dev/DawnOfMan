import { BOARD_PICTURE } from "./BOARD_PICTURE";

const PIXELS_PER_UNIT = 2;

export function boardPictureSvg(content: string): string {
  const { left, top, width, height } = BOARD_PICTURE;
  const size = `width="${String(width * PIXELS_PER_UNIT)}" height="${String(height * PIXELS_PER_UNIT)}"`;
  const box = [left, top, width, height].join(" ");
  return `<svg xmlns="http://www.w3.org/2000/svg" ${size} viewBox="${box}">${content}</svg>`;
}
