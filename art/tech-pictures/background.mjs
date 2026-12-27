import { tufts } from "./fur.mjs";
import { COAL, fill, shaded, spray, stroke, strokes } from "./paint.mjs";

export const STAG_BODY =
  "M285 200C296 176 340 170 380 178 420 184 455 170 472 194 482 214 472 240 455 250 420 262 372 256 335 262 303 264 282 240 285 200ZM287 222C282 184 268 156 256 136L282 114C300 140 322 164 350 178ZM262 107C276 102 291 111 287 127 281 139 262 138 248 146 236 153 225 151 225 143 228 133 246 119 262 107ZM283 113C294 101 308 100 314 105 308 116 295 121 285 121ZM470 192C482 190 490 200 488 214 480 212 474 206 470 200Z";
export const stagLimbs = (colour) =>
  stroke("M308 240 305 292", 17, colour) +
  stroke("M305 292 309 350", 10, colour) +
  stroke("M330 246 318 290", 16, colour) +
  stroke("M318 290 288 312 292 330", 9, colour) +
  stroke("M446 232C452 262 436 276 440 296", 20, colour) +
  stroke("M440 296 434 350", 10, colour) +
  stroke("M462 222C478 256 464 276 474 298", 18, colour) +
  stroke("M474 298 472 350", 9, colour);
export const stagAntlers = (colour, width) =>
  stroke(
    "M270 108C258 88 262 58 236 32M262 84C250 82 240 78 230 66M260 62C268 54 274 44 274 30M250 46C240 46 230 42 222 34M279 107C294 86 296 66 326 46M290 86C302 88 314 84 324 74M299 70C296 58 298 46 304 34M312 56C324 56 336 50 342 40",
    width,
    colour,
  );
export const AUROCHS =
  "M-33-3C-22-11-6-14 13-12 20-11 25-13 29-17L35-14 38-6 32 0C29 6 25 11 18 14 3 18-14 18-28 15-34 12-38 4-33-3Z";
export const aurochs = (x, y, size, colour) =>
  `<g transform="translate(${x} ${y}) scale(${size} ${Math.abs(size)})">${stroke("M-22 9-26 29M-11 12-10 30M9 12 7 30M20 8 25 27M-35-2C-39 1-41 6-40 11M30-16C31-22 35-27 40-28M35-13C38-17 42-18 46-16", 5, colour)}${fill(AUROCHS, colour)}</g>`;
export const smallPerson = (x, y, size, colour, bend = 0) =>
  `<g transform="translate(${x} ${y}) scale(${size})"><circle cx="${bend * 9}" cy="${-42 + Math.abs(bend) * 5}" r="7.500" fill="${colour}"/>${fill("M-7-32C-2-37 7-36 9-31L10 2-10 2Z", colour)}${stroke("M-6 0-8 22M6 0 8 22M-6-28-12-10M8-28 13-10", 5, colour)}</g>`;
export const ground = (y, colour) =>
  stroke(`M12 ${y}C120 ${y - 7} 210 ${y + 7} 320 ${y}S510 ${y - 6} 590 ${y + 2}`, 6, colour);

export const stagAt = (x, y, size, colour, flip = 1) =>
  `<g transform="translate(${x} ${y}) scale(${size * flip} ${size})"><g transform="translate(-370 -190)">${fill(STAG_BODY, colour)}${stagLimbs(colour)}${stagAntlers(colour, 10)}</g></g>`;
export const BISON =
  "M-60 4C-58-14-44-22-30-24-18-46 10-48 24-30 38-26 50-18 56-6 60 6 52 18 42 18 38 26 30 26 28 16 10 22-22 22-40 18-54 18-60 14-60 4Z";
export const bison = (x, y, size, colour, dark, flip = 1) =>
  `<g transform="translate(${x} ${y}) scale(${size * flip} ${size})">${stroke("M-46 14-50 34-48 46M-32 16-30 34-33 46M14 14 12 34 9 46M26 16 28 32 26 45", 8, colour)}${stroke("M-58 2C-68 8-66 20-70 26", 4, colour)}${shaded(fill(BISON, colour), spray(20, 8, 46, 34, dark, 0.95) + spray(-10, -40, 60, 18, dark, 0.8) + spray(-50, 16, 30, 16, dark, 0.7))}${stroke("M42-14C44-26 54-28 56-36M50-10C56-18 64-18 66-26", 4.5, dark)}${strokes(tufts(4, 16, 0, 12, 40, 8, -2, 9), 2.6, dark)}${strokes(tufts(8, 14, -16, -42, 38, 10, 5, -8), 2.6, dark)}<circle cx="45" cy="-2" r="2.400" fill="#efe3c8"/></g>`;
export const villager = (x, y, size, skin, pelt, look = 1, arms = "") =>
  `<g transform="translate(${x} ${y}) scale(${size * look} ${size})">${stroke("M-5 0-7 24-3 26M6 0 8 24 13 26", 6, skin)}${fill("M-8-34C-3-39 7-38 10-33L10 0-9 0Z", skin)}${arms || stroke("M-7-30-13-16-9-4M9-30 15-18 12-6", 5, skin)}<circle cx="3" cy="-46" r="8" fill="${skin}"/>${fill("M9-52C4-60-8-57-8-46-10-38-10-32-13-28-6-28-4-34-4-42-1-48 4-48 9-52Z", COAL)}${fill("M-9-22 11-22 14 6 9 2 5 8 0 2-5 8-8 2-13 5Z", pelt)}${strokes(tufts(3, 9, -8, -18, 16, 14, 0, 6), 1.8, COAL)}</g>`;
export const barbed = (x, y, turn, colour) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${stroke("M0 0V-26M0-20-6-27M0-20 6-27M0-12-6-19M0-12 6-19", 3.2, colour)}</g>`;
