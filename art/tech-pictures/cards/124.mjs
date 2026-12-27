import { flame } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, placed, around } from "../shapes.mjs";
import { rimmed, inked, posed, STANDING } from "../small_parts.mjs";
import { box, puffs } from "../workshop_parts.mjs";
import { jar } from "../trade_parts.mjs";

const aqueduct = () => {
  const stoneWork = "#f4e2bc";
  const arch = (x, base, w, top) =>
    fill(`M${x - w} ${base}V${top + w}A${w} ${w} 0 0 1 ${x + w} ${top + w}V${base}Z`, COAL) +
    fill(
      `M${x - w + 6} ${base}V${top + w}A${w - 6} ${w - 6} 0 0 1 ${x + w - 6} ${top + w}V${base}Z`,
      "#8cc4d8",
    );
  return (
    fill("M0 0H600V300H0Z", "#8cc4d8", 'opacity=".9" filter="url(#melt)"') +
    pigment(
      box(
        -20,
        62,
        528,
        320,
        stoneWork,
        spray(160, 120, 200, 90, "#ffffff", 0.7) + spray(420, 280, 120, 120, "#b08858", 0.6),
        12,
      ) +
        [40, 118, 196, 274, 352, 430].map((x) => arch(x, 176, 27, 108)).join("") +
        box(-20, 172, 528, 20, "#d8b880", "", 8) +
        [70, 226, 382].map((x) => arch(x, 400, 60, 214)).join("") +
        limb(
          [
            [-20, 58, 24],
            [508, 58, 24],
          ],
          COAL,
        ) +
        limb(
          [
            [-20, 56, 15],
            [508, 56, 15],
          ],
          "#2c8cc0",
        ) +
        rimmed(
          [
            [506, 58, 18],
            [546, 84, 22],
            [552, 180, 26],
            [552, 324, 32],
          ],
          "#2c8cc0",
          COAL,
          9,
        ) +
        fill(
          "M-10 362C60 330 120 350 160 372 240 340 300 350 330 374 400 350 440 366 470 384H612V420H-10Z",
          "#6a9a3c",
          `stroke="${COAL}" stroke-width="8"`,
        ) +
        inked("M482 330H612V388H500Z", "#d8b880", "", 10) +
        oval(552, 330, 62, 14, "#5ac0e0") +
        posed({
          at: [430, 352],
          size: 0.9,
          look: 1,
          ...STANDING,
          arms: [
            [
              [16, -18],
              [30, -26],
            ],
          ],
          skin: "#6a2c16",
          pelt: "#c8301c",
        }),
    ) +
    fineLines(
      stroke(
        "M20 92H60M100 92H150M200 92H240M300 92H340M400 92H450M140 230H156M296 250H312M452 230H480M452 280H490M452 320H470M140 290H156M300 310H314",
        5,
        "#a87e4c",
      ) +
        stroke("M546 100V160M558 190V250M546 270V316M30 56H80M180 56H240M340 56H390", 5, "#d0f0fc"),
    )
  );
};

const vaultedCellar = () => {
  const vault = (x, y, w, h) =>
    `M${x - w} ${y + h}V${y}C${x - w} ${y - w * 0.9} ${x + w} ${y - w * 0.9} ${x + w} ${y}V${y + h}Z`;
  const sunk = (x, y, size, colour) =>
    oval(x, y + 46 * size, 96 * size, 30 * size, "#0c0808") +
    placed(
      x,
      y,
      size,
      0,
      inked(
        "M-34-104H34L30-84C84-62 92 10 78 48 40 66-40 66-78 48-92 10-84-62-30-84Z",
        colour,
        spray(-30, -30, 34, 54, "#ffd8a0", 0.95) + spray(56, 20, 30, 60, "#3a1008", 0.7),
        10,
      ) +
        oval(0, -104, 40, 13, COAL) +
        inked("M-34-108Q0-136 34-108 0-94-34-108Z", "#f0dcb0", "", 7),
    );
  return (
    pigment(
      fill(vault(300, 210, 290, 230), COAL) +
        fill(vault(300, 214, 274, 230), "#8a5a3c") +
        fill(vault(300, 214, 232, 230), COAL) +
        fill(vault(300, 216, 220, 230), "#6a4028") +
        fill(vault(300, 218, 178, 230), COAL) +
        fill(vault(300, 220, 168, 230), "#4a2a1c") +
        fill(vault(300, 222, 130, 170), "#1c100c") +
        spray(300, 170, 200, 130, "#ffb040", 0.95) +
        fill(
          "M-10 330C160 306 440 306 612 330V420H-10Z",
          "#b0804c",
          `stroke="${COAL}" stroke-width="9"`,
        ) +
        [0, 1, 2, 3, 4]
          .map((k) => box(470 + k * 26, 296 - k * 34, 150, 38, "#a89880", "", 8))
          .join("") +
        sunk(196, 272, 0.62, "#c8602c") +
        sunk(330, 268, 0.6, "#d87a38") +
        sunk(100, 326, 1.02, "#d86a30") +
        sunk(272, 338, 1.08, "#e8843c") +
        sunk(438, 332, 1, "#d86a30") +
        stroke("M300 44V96", 7, "#d8b070") +
        inked("M270 100H330C328 124 272 124 270 100Z", "#d8b070", "", 8) +
        flame(300, 102, 0.42, "#e8501c", "#f8b030", "#fff4c0"),
    ) +
    fineLines(
      around(15, 300, 214, 254, 208, Math.PI, Math.PI * 2)
        .map(([x, y]) =>
          stroke(`M${x} ${y}L${300 + (x - 300) * 1.075} ${214 + (y - 214) * 1.075}`, 6, "#2a140c"),
        )
        .join("") +
        stroke(
          "M52 336Q100 350 148 336M220 350Q272 364 324 350M392 342Q438 354 484 342",
          6,
          "#6a2410",
        ) +
        stroke("M8 8 70 60M8 50 50 40M40 8 34 46M20 24 58 20", 3.5, "#d8d0c4"),
    )
  );
};

const grapeJar = () => {
  const cluster = (x, y, look) =>
    puffs(
      [
        [0, 0],
        [28, -2],
        [56, 2],
        [84, -2],
        [12, 26],
        [42, 26],
        [70, 26],
        [26, 52],
        [56, 52],
        [40, 78],
      ].map(([dx, dy]) => [x + dx * look, y + dy, 17]),
      "#7a3ca0",
      COAL,
      5,
    );
  const shine = (x, y, look) =>
    dots(
      [
        [0, 0],
        [28, -2],
        [56, 2],
        [84, -2],
        [12, 26],
        [42, 26],
        [70, 26],
        [26, 52],
        [56, 52],
        [40, 78],
      ].map(([dx, dy]) => [x + dx * look - 5, y + dy - 6]),
      4.5,
      "#e0b8f8",
    );
  const leaf = (x, y, size, turn) =>
    placed(
      x,
      y,
      size,
      turn,
      inked(
        "M0 34C-14 22-40 30-44 8-52-8-34-18-26-14-26-36-8-40 0-50 8-40 26-36 26-14 34-18 52-8 44 8 40 30 14 22 0 34Z",
        "#7ab03c",
        stroke("M0 34V-36M0 14-28 2M0 14 28 2", 5, "#3a6a1c"),
        8,
      ),
    );
  return (
    spray(300, 200, 280, 220, "#2a0610", 0.75) +
    pigment(
      stroke(
        "M196 74C130 40 70 60 20 110M404 74C470 40 530 60 580 110M196 74C250 20 350 20 404 74",
        17,
        COAL,
      ) +
        stroke(
          "M196 74C130 40 70 60 20 110M404 74C470 40 530 60 580 110M196 74C250 20 350 20 404 74",
          8,
          "#a87038",
        ) +
        jar(
          300,
          220,
          1.72,
          "#fbecc8",
          "#ffffff",
          box(-80, -30, 160, 46, "#5a1c4a", "", 6) + stroke("M-70 40H70M-70 52H70", 5, "#a8401c"),
        ) +
        cluster(150, 140, -1) +
        cluster(450, 140, 1) +
        leaf(182, 84, 1.1, -30) +
        leaf(418, 84, 1.1, 30) +
        leaf(60, 92, 0.9, 20) +
        leaf(540, 92, 0.9, -20) +
        inked(
          "M462 304H560C558 346 536 352 520 354V378H544V390H478V378H502V354C486 352 464 346 462 304Z",
          "#e8b048",
          spray(488, 320, 20, 24, "#fff4c8", 0.9),
          9,
        ) +
        oval(511, 304, 48, 11, COAL) +
        oval(511, 305, 40, 7, "#a81c50") +
        rimmed(
          [
            [118, 300, 30],
            [112, 340, 24],
            [106, 366, 24],
            [140, 376, 18],
          ],
          "#e0a060",
          COAL,
          8,
        ) +
        rimmed(
          [
            [62, 290, 30],
            [54, 326, 24],
            [48, 352, 24],
            [82, 362, 18],
          ],
          "#c87a40",
          COAL,
          8,
        ) +
        puffs(
          [
            [24, 384, 12],
            [50, 388, 12],
            [78, 384, 12],
            [104, 392, 12],
            [132, 396, 12],
            [160, 390, 12],
          ],
          "#7a3ca0",
          COAL,
          4,
        ),
    ) +
    fineLines(
      shine(150, 140, -1) +
        shine(450, 140, 1) +
        around(5, 300, 206, 1, 1)
          .map((unused, k) => stroke(`M${212 + k * 35} 206q9-20 18 0t18 0`, 5, "#f0c0e0"))
          .join(""),
    )
  );
};

export const TECHS = {
  "Water System": { seed: 371, draw: aqueduct },
  Cellars: { seed: 372, draw: vaultedCellar },
  Wine: { seed: 373, draw: grapeJar },
};
