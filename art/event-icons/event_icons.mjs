import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const [folder] = process.argv.slice(2);
const SIZE = 240;
const COAL = "#1b1412";
const CHALK = "#f3ead6";
const RED = "#8e3219";
const OCHRE = "#e3a435";
const BROWN = "#74451f";
const line = (d, width, colour) =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d, colour) => `<path d="${d}" fill="${colour}"/>`;
const dot = (x, y, r, colour) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`;

const outline = (seed, radius) => {
  const points = Array.from({ length: 40 }, (unused, k) => {
    const a = (k / 40) * Math.PI * 2;
    const r =
      radius +
      2.6 * Math.sin(a * 3 + seed) +
      1.8 * Math.sin(a * 7 + seed * 2.3) +
      1.6 * Math.sin(k * 2.1 + seed * 5);
    return `${(120 + r * Math.cos(a)).toFixed(1)} ${(120 + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
};

const STAG =
  "M285 200C296 176 340 170 380 178 420 184 455 170 472 194 482 214 472 240 455 250 420 262 372 256 335 262 303 264 282 240 285 200ZM287 222C282 184 268 156 256 136L282 114C300 140 322 164 350 178ZM262 107C276 102 291 111 287 127 281 139 262 138 248 146 236 153 225 151 225 143 228 133 246 119 262 107Z";
const stag = (colour) =>
  shape(STAG, colour) +
  line("M308 240 305 292 309 346M446 232C452 262 436 276 440 296L434 346", 18, colour) +
  line("M330 246 318 290 292 312 296 332M462 222C478 256 464 276 474 298L472 346", 14, colour) +
  line(
    "M270 108C258 88 262 58 236 32M262 84C250 82 240 78 230 66M260 62C268 54 274 44 274 30M279 107C294 86 296 66 326 46M290 86C302 88 314 84 324 74M299 70C296 58 298 46 304 34",
    12,
    colour,
  );

const storm = () =>
  line("M58 142 44 176M82 146 64 190M172 144 156 184M192 138 180 170M150 150 134 196", 7, CHALK) +
  shape(
    "M50 132C28 130 24 98 48 92 46 62 84 46 104 62 122 36 166 42 170 74 200 66 218 104 194 124 186 134 172 134 160 132 130 140 90 138 50 132Z",
    COAL,
  ) +
  line(
    "M62 112C54 98 66 86 78 90M90 82C94 66 116 64 124 78M140 78C148 64 164 72 162 86M172 98C184 94 190 106 184 114",
    6,
    "#b9aed0",
  ) +
  line("M130 98 100 146 132 146 106 204", 17, OCHRE) +
  line("M128 104 106 140", 5, CHALK);

const animals = () =>
  `<g transform="translate(92 128) scale(.47) translate(-364 -190)">${stag(RED)}${dot(262, 121, 7, CHALK)}</g>` +
  line("M88 124 98 128M110 124 122 126M92 138 104 140M116 138 128 138", 4.5, CHALK) +
  `<g transform="translate(206 206) scale(.8) translate(-212 -206)">` +
  shape(
    "M158 178C164 160 190 156 204 172 214 184 212 202 202 206L166 206C160 202 156 190 158 178Z",
    BROWN,
  ) +
  shape(
    "M146 168C146 156 158 150 168 154 178 158 178 172 170 178 160 182 148 178 146 168Z",
    BROWN,
  ) +
  line("M160 154C156 142 158 134 160 124M168 154C172 144 176 136 182 130", 9, BROWN) +
  dot(211, 190, 7, CHALK) +
  dot(156, 164, 3.4, COAL) +
  line("M164 206H178M190 206H206", 7, COAL) +
  "</g>" +
  shape("M146 68C156 60 172 62 184 72L200 68 192 80C180 88 160 86 146 68Z", COAL) +
  shape("M162 68C160 50 170 38 184 32 184 48 184 60 178 72Z", COAL) +
  shape("M172 72C182 56 196 50 208 50 204 62 196 70 184 78Z", COAL) +
  line("M44 206C80 200 120 210 196 206", 5, BROWN);

const basket = (x, y, w, h) => {
  const edge = (t) => w * (0.5 - 0.13 * t * t);
  const rows = [0.2, 0.42, 0.64, 0.86]
    .map(
      (t) =>
        `M${x - edge(t)} ${y + h * t}Q${x} ${y + h * t + w * 0.07} ${x + edge(t)} ${y + h * t}`,
    )
    .join("");
  const ribs = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75]
    .map((k) => `M${x + k * w * 0.5} ${y}L${x + k * w * 0.38} ${y + h}`)
    .join("");
  return (
    shape(
      `M${x - w / 2} ${y}Q${x - w * 0.49} ${y + h * 0.7} ${x - w * 0.37} ${y + h}Q${x} ${y + h * 1.12} ${x + w * 0.37} ${y + h}Q${x + w * 0.49} ${y + h * 0.7} ${x + w / 2} ${y}Z`,
      "#b57f3c",
    ) +
    line(ribs, w * 0.034, "#5a3216") +
    line(rows, w * 0.05, "#5a3216") +
    line(`M${x - w * 0.52} ${y}Q${x} ${y + w * 0.09} ${x + w * 0.52} ${y}`, w * 0.1, "#4a2812")
  );
};
const leaf = (x, y, turn, long) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${shape(`M0 0C-13 ${-long * 0.35} -10 ${-long * 0.75} 0 ${-long} 10 ${-long * 0.75} 13 ${-long * 0.35} 0 0Z`, "#33451c")}${line(`M0 ${-long * 0.15}V${-long * 0.75}`, 3, "#a9b56a")}</g>`;
const baskets = () =>
  leaf(64, 112, -34, 58) +
  leaf(82, 112, -12, 72) +
  leaf(102, 112, 10, 70) +
  leaf(120, 112, 34, 52) +
  dot(178, 122, 11, "#a32a18") +
  dot(198, 126, 9, "#a32a18") +
  dot(162, 128, 8, "#a32a18") +
  basket(180, 138, 66, 52) +
  dot(112, 102, 12, "#a32a18") +
  dot(132, 106, 10, "#5c1f2c") +
  dot(94, 106, 9, "#a32a18") +
  basket(92, 118, 108, 82);

const ICONS = {
  inhospitable: { rock: "#84789f", seed: 7, art: storm },
  "easy-going": { rock: "#c9c8bd", seed: 12, art: animals },
  plenty: { rock: "#98a06e", seed: 21, art: baskets },
};

const picture = ({
  rock,
  seed,
  art,
}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}"><defs>
<filter id="rock" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".022 .03" numOctaves="5" seed="${seed}" result="n"/><feDiffuseLighting in="n" surfaceScale="9" diffuseConstant="1.15" lighting-color="${rock}"><feDistantLight azimuth="235" elevation="56"/></feDiffuseLighting></filter>
<filter id="relief" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".022 .03" numOctaves="5" seed="${seed}" result="n"/><feDiffuseLighting in="n" surfaceScale="7" diffuseConstant="1.25" lighting-color="#fff"><feDistantLight azimuth="235" elevation="54"/></feDiffuseLighting></filter>
<filter id="powder" x="0" y="0" width="${SIZE}" height="${SIZE}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="4" seed="4" result="e"/><feDisplacementMap in="SourceGraphic" in2="e" scale="9" xChannelSelector="R" yChannelSelector="G" result="r"/><feGaussianBlur in="r" stdDeviation=".6" result="p"/><feTurbulence type="fractalNoise" baseFrequency=".13" numOctaves="4" seed="${seed + 3}" result="g"/><feColorMatrix in="g" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -6 0 0 0 4.75" result="m"/><feComposite in="p" in2="m" operator="in"/></filter>
<radialGradient id="round" cx=".42" cy=".38" r=".62"><stop offset=".62" stop-color="#120c08" stop-opacity="0"/><stop offset="1" stop-color="#120c08" stop-opacity=".62"/></radialGradient>
<clipPath id="stone"><path d="${outline(seed, 112)}"/></clipPath></defs>
<g clip-path="url(#stone)"><rect width="${SIZE}" height="${SIZE}" filter="url(#rock)"/><g filter="url(#powder)">${art()}</g><rect width="${SIZE}" height="${SIZE}" filter="url(#relief)" style="mix-blend-mode:multiply" opacity=".55"/><rect width="${SIZE}" height="${SIZE}" fill="url(#round)"/><path d="${outline(seed, 110)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><path d="${outline(seed, 112)}" fill="none" stroke="#15100c" stroke-width="5"/></g></svg>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: SIZE, height: SIZE } });
for (const [name, icon] of Object.entries(ICONS)) {
  await page.setContent(`<body style="margin:0;background:transparent">${picture(icon)}</body>`);
  const png = await page.screenshot({ omitBackground: true });
  const webp = await page.evaluate(
    async (source) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      const canvas = Object.assign(document.createElement("canvas"), {
        width: image.width,
        height: image.height,
      });
      canvas.getContext("2d").drawImage(image, 0, 0);
      return canvas.toDataURL("image/webp", 0.88);
    },
    `data:image/png;base64,${png.toString("base64")}`,
  );
  writeFileSync(join(folder, `${name}.webp`), Buffer.from(webp.split(",")[1], "base64"));
}
await browser.close();
