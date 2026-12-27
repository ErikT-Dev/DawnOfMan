import { H, W } from "./paint.mjs";

export const ROCKS = {
  "warm sandstone": { light: "#a8694a", grain: ".010 .015", height: 12 },
  "dark rock": { light: "#5e4c40", grain: ".010 .015", height: 12 },
  "pale limestone": { light: "#cbbfae", grain: ".010 .015", height: 12 },
  "red clay": { light: "#7c3526", grain: ".016 .013", height: 9 },
  "yellow sandstone": { light: "#cba45a", grain: ".004 .030", height: 9 },
};

const relief = (id, { grain }, seed, light, height, strength) =>
  `<defs><filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${grain}" numOctaves="6" seed="${seed}" result="n"/><feDiffuseLighting in="n" surfaceScale="${height}" diffuseConstant="${strength}" lighting-color="${light}"><feDistantLight azimuth="235" elevation="54"/></feDiffuseLighting></filter></defs>`;

export const onRock = (rock, seed, art) =>
  `${relief("rock", rock, seed, rock.light, rock.height, 1.12)}<rect width="${W}" height="${H}" filter="url(#rock)"/>${art}${relief("relief", rock, seed, "#fff", rock.height + 3, 1.22)}<rect width="${W}" height="${H}" filter="url(#relief)" opacity=".75" style="mix-blend-mode:multiply"/><rect width="${W}" height="${H}" fill="url(#vignette)" opacity=".75"/>`;
