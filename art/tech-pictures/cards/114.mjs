import { flame } from "../fire_and_stones.mjs";
import { stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { limb } from "../shapes.mjs";
import { rimmed, inked, posed, RUNNING } from "../small_parts.mjs";
import { steed } from "../beasts.mjs";
import { bar, box, molten, sparks, coals, bellows } from "../workshop_parts.mjs";

const fallingStar = () => {
  const runner = (x, y, look, colour) =>
    posed({
      at: [x, y],
      size: 0.86,
      look,
      ...RUNNING,
      arms: [
        [
          [24, -44],
          [36, -62],
        ],
        [
          [-10, -40],
          [-14, -60],
        ],
      ],
      skin: colour,
      hair: "#b8481c",
      pelt: "#f4e0b0",
    });
  return (
    fill("M0 0H600V330H0Z", "#12182c", 'opacity=".72" filter="url(#melt)"') +
    spray(210, 260, 260, 160, "#e8641c", 0.95) +
    pigment(
      limb(
        [
          [640, -70, 170],
          [440, 70, 130],
          [250, 218, 116],
        ],
        "#a8281a",
      ) +
        limb(
          [
            [620, -60, 110],
            [430, 78, 96],
            [244, 222, 96],
          ],
          "#f0842c",
        ) +
        limb(
          [
            [560, -16, 40],
            [400, 100, 58],
            [240, 224, 78],
          ],
          "#ffe07a",
        ) +
        inked(
          "M150 236C146 196 176 170 212 166 252 160 284 186 288 222 290 262 262 292 222 296 182 298 154 272 150 236Z",
          "#4a4650",
          spray(240, 200, 40, 40, "#f8a050", 0.95) + spray(180, 260, 40, 40, "#1c1820", 0.8),
          12,
        ) +
        fill(
          "M-10 364C60 340 120 340 170 366 250 380 330 340 420 352 500 344 560 350 612 358V420H-10Z",
          "#3a2014",
        ) +
        oval(180, 380, 96, 17, COAL) +
        oval(180, 383, 74, 10, "#e8641c") +
        runner(410, 320, 1, "#e8a060") +
        runner(486, 326, 1, "#c8703c") +
        runner(556, 320, 1, "#e8a060"),
    ) +
    fineLines(
      [
        [192, 214, 15],
        [240, 250, 18],
        [200, 262, 10],
        [246, 206, 9],
      ]
        .map(([x, y, r]) => oval(x, y, r, r * 0.8, "#1c1820"))
        .join("") +
        dots(
          [
            [40, 40],
            [110, 80],
            [180, 30],
            [260, 60],
            [60, 140],
            [330, 24],
            [540, 180],
            [580, 240],
            [480, 230],
            [400, 210],
            [30, 220],
          ],
          4,
          "#fbf4e2",
        ) +
        sparks(17, 20, 190, 260, 150, 100, "#ffd860", 0.6, 3.6),
    )
  );
};

const toolFront = () => {
  const handle = (x, y, low) => bar(x, y, x, low, 11, "#c88a48", 6);
  const horse = steed(458, 270, 0.84, 1, { coat: "#c89458", light: "#f8d8a0", shade: "#7a4a24" });
  const grey = "#6a7480";
  const hung =
    handle(116, 132, 200) +
    box(94, 124, 44, 26, grey, spray(106, 130, 16, 8, "#ffffff", 0.8), 7) +
    handle(172, 132, 200) +
    inked(
      "M166 124H190C208 130 212 150 206 166 194 156 184 152 166 150Z",
      grey,
      spray(194, 134, 14, 12, "#ffffff", 0.8),
      7,
    ) +
    rimmed(
      [
        [232, 124, 9],
        [240, 152, 9],
        [228, 200, 9],
      ],
      grey,
      COAL,
      6,
    ) +
    rimmed(
      [
        [252, 124, 9],
        [244, 152, 9],
        [256, 200, 9],
      ],
      grey,
      COAL,
      6,
    ) +
    rimmed(
      [
        [132, 270, 12],
        [156, 256, 14],
        [160, 230, 12],
        [140, 218, 8],
      ],
      grey,
      COAL,
      6,
    ) +
    handle(124, 262, 292) +
    inked("M190 222H208V276L199 296 190 276Z", grey, "", 7) +
    bar(180, 220, 218, 220, 9, "#c88a48", 6);
  return (
    pigment(
      fill("M-10 366H612V420H-10Z", "#2a0c08") +
        horse.paint +
        box(56, 98, 406, 276, "#f0d8a8", spray(150, 200, 150, 100, "#fffaf0", 0.7), 12) +
        inked(
          "M22 104 70 26H448L496 104Z",
          "#17100c",
          spray(250, 50, 200, 24, "#8a5a40", 0.7),
          10,
        ) +
        stroke("M80 116H270M80 212H270", 9, "#8a4a20") +
        hung +
        fill("M296 374V190C306 140 426 140 436 190V374Z", COAL) +
        fill("M308 374V196C316 158 416 158 424 196V374Z", "#c8401c") +
        spray(366, 300, 80, 100, "#ffd860", 0.98) +
        inked(
          "M316 300H414L404 322H384V346L402 370H328L346 346V322C330 320 320 312 316 300Z",
          "#17100c",
          "",
          4,
        ) +
        bar(340, 292, 398, 292, 9, "#fff0a8", 5, "#a8281a"),
    ) +
    fineLines(
      horse.lines +
        stroke("M100 92 116 40M170 92 180 40M250 92V40M330 92 322 40M410 92 398 40", 6, "#a86a40") +
        sparks(31, 10, 366, 280, 50, 50, "#fff0a8", -3, -0.1),
    )
  );
};

const bellowedCoals = () => {
  const smith = [
    [230, 0],
    [370, 0],
  ];
  return (
    spray(300, 210, 260, 160, "#e8541c", 0.95) +
    pigment(
      inked(
        "M232-20H368L392 118C360 140 240 140 208 118Z",
        "#8a4a24",
        spray(270, 40, 40, 70, "#d89058", 0.7),
        10,
      ) +
        smith.map(([x, y]) => bar(x, y, x + (x < 300 ? -26 : 26), 60, 30, "#5a1f12", 8)).join("") +
        inked("M120 250H480L450 388H150Z", "#8a8078", spray(210, 320, 80, 60, "#e8e0d8", 0.8), 12) +
        oval(300, 252, 192, 54, COAL) +
        oval(300, 250, 178, 44, "#a8281a") +
        coals(77, 74, 148, 222, 304, 54, 17) +
        spray(300, 246, 130, 46, "#ff7a20", 0.6) +
        flame(232, 236, 0.62, "#c8401c", "#f8962c", "#fff0a8") +
        flame(372, 236, 0.62, "#c8401c", "#f8962c", "#fff0a8") +
        molten([
          [300, 254, 30],
          [300, 200, 30],
          [300, 152, 22],
        ]) +
        bar(300, 146, 300, 96, 17, "#6a7480") +
        oval(300, 90, 27, 19, COAL) +
        oval(300, 90, 21, 13, "#5a1f12") +
        bellows(70, 302, 0.78, -14, "#c8702c") +
        bellows(530, 302, 0.78, 14, "#c8702c", -1),
    ) +
    fineLines(
      sparks(55, 26, 300, 200, 210, 120, "#d8501c", -2.9, -0.2) +
        stroke(
          "M190 300H290M310 300H410M176 336H240M260 336H340M360 336H424M196 368H290M310 368H404",
          6,
          "#5a4a42",
        ) +
        stroke("M250 20V100M350 20V100", 4, "#5a2a14"),
    )
  );
};

export const TECHS = {
  "Meteoric Iron": { seed: 337, draw: fallingStar },
  Smithy: { seed: 338, draw: toolFront },
  Forge: { seed: 339, draw: bellowedCoals },
};
