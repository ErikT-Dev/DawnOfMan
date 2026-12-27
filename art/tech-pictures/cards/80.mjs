import { openHand } from "../figures.mjs";
import { stroke, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { line } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";

const COPPER = "#e8742c";
const SHINE = "#ffd09c";

const sevenCoils = () => {
  const wrist = openHand({
    at: [300, 272],
    size: 0.88,
    turn: 180,
    skin: "#f0c890",
    light: "#fff0d0",
    mark: "#f0c890",
    long: 330,
  });
  const coil = (y) => [
    [232, y - 8, 20],
    [262, y + 14, 25],
    [310, y + 18, 27],
    [352, y + 6, 25],
    [370, y - 14, 20],
  ];
  const snail = (x, y, look) =>
    line(
      Array.from({ length: 15 }, (unused, k) => [
        x + Math.cos(k * 0.75) * (34 - k * 2.2) * look,
        y + Math.sin(k * 0.75) * (34 - k * 2.2),
      ]),
    );
  const pin = (x, look) =>
    rimmed(
      [
        [x, 110, 12],
        [x + 10 * look, 380, 5],
      ],
      COPPER,
      COAL,
      7,
    ) +
    oval(x, 84, 40, 40, COAL) +
    oval(x, 84, 32, 32, COPPER);
  return (
    spray(300, 160, 240, 210, "#1c0a06", 0.75) +
    pigment(
      wrist.paint +
        [36, 66, 96, 126, 156, 186, 216].map((y) => rimmed(coil(y), COPPER, COAL, 9)).join("") +
        stroke(snail(196, 232, 1) + snail(404, 22 + 10, 1), 22, COAL) +
        stroke(snail(196, 232, 1) + snail(404, 32, 1), 13, COPPER) +
        pin(96, 1) +
        pin(504, -1),
    ) +
    fineLines(
      [36, 66, 96, 126, 156, 186, 216]
        .map((y) =>
          line([
            [256, y + 6],
            [290, y + 13],
            [326, y + 9],
          ]),
        )
        .map((d) => stroke(d, 6, SHINE))
        .join("") +
        stroke(snail(96, 84, 0.62) + snail(504, 84, 0.62), 5, "#5a1c08") +
        stroke("M182 208C190 200 204 200 212 206", 5, SHINE),
    )
  );
};

const daggerAndSpearhead = () =>
  spray(300, 200, 310, 200, "#fbecc0", 0.6) +
  pigment(
    inked("M250 252H352V396H250Z", "#8a8078", spray(280, 300, 30, 60, "#e0d8cc", 0.8), 7) +
      inked("M300 270 322 316 312 372H288L278 316Z", "#3a322c", "", 4) +
      inked(
        "M108 138H220L198 262 164 400 130 262Z",
        COPPER,
        spray(136, 230, 24, 120, SHINE, 0.95) + spray(196, 260, 20, 110, "#7a2408", 0.8),
        9,
      ) +
      inked("M92 112H236L226 150H102Z", "#5a2410", "", 8) +
      rimmed(
        [
          [164, 104, 40],
          [164, 50, 32],
        ],
        "#5a2410",
        COAL,
        9,
      ) +
      rimmed(
        [
          [128, 26, 24],
          [200, 26, 24],
        ],
        "#f0dcb0",
        COAL,
        8,
      ) +
      rimmed(
        [
          [440, 280, 34],
          [440, 420, 32],
        ],
        "#8c4a1c",
        COAL,
        9,
      ) +
      inked("M412 304 416 240 468 240 472 304Z", "#b8501c", "", 8) +
      inked(
        "M440 6C500 70 540 140 532 190 520 236 470 252 440 254 410 252 360 236 348 190 340 140 380 70 440 6Z",
        COPPER,
        spray(398, 140, 34, 110, SHINE, 0.95) + spray(500, 170, 30, 90, "#7a2408", 0.8),
        9,
      ),
  ) +
  fineLines(
    stroke("M164 160V380M440 30V250", 7, "#7a2408") +
      dots(
        [
          [118, 131],
          [164, 131],
          [210, 131],
          [442, 280],
        ],
        7,
        SHINE,
      ) +
      stroke(
        "M146 62 182 70M146 80 182 88M422 316 460 326M420 334 460 344M420 352 460 362",
        6,
        "#f8f0dc",
      ),
  );

const standingTools = () => {
  const teeth = Array.from(
    { length: 12 },
    (unused, k) => `L${348} ${42 + k * 20}L${332} ${52 + k * 20}`,
  ).join("");
  return (
    spray(300, 190, 310, 190, "#c8783c", 0.75) +
    pigment(
      inked("M-14 344H614V382H-14Z", "#a4562c", spray(200, 350, 260, 14, "#e8a868", 0.8), 8) +
        inked("M50 382H104V424H50ZM496 382H550V424H496Z", "#7a3a1c", "", 7) +
        inked("M88 34H164L144 84V220H108V84Z", COPPER, spray(116, 120, 14, 110, SHINE, 0.95), 8) +
        rimmed(
          [
            [126, 234, 42],
            [126, 330, 38],
          ],
          "#f0dcb0",
          COAL,
          9,
        ) +
        inked(
          `M268 26 332 32${teeth}L332 286H268Z`,
          COPPER,
          spray(286, 150, 16, 140, SHINE, 0.95),
          8,
        ) +
        rimmed(
          [
            [300, 292, 46],
            [298, 330, 40],
          ],
          "#f0dcb0",
          COAL,
          9,
        ) +
        inked(
          "M392 76C430 24 510 24 548 76L506 140 500 340H440L434 140Z",
          COPPER,
          spray(456, 180, 18, 150, SHINE, 0.95) + spray(470, 60, 60, 20, SHINE, 0.9),
          8,
        ),
    ) +
    fineLines(
      stroke("M106 246H146M106 262H146M278 300H322", 6, "#a4281a") +
        stroke("M410 78C444 46 496 46 530 78M96 48H156", 5, "#7a2408") +
        dots(
          [
            [196, 330],
            [214, 318],
            [226, 334],
            [206, 304],
            [370, 332],
            [386, 320],
            [402, 334],
            [378, 304],
            [566, 330],
            [580, 318],
            [40, 330],
            [54, 318],
            [190, 398],
            [350, 400],
            [390, 394],
            [240, 404],
          ],
          5.5,
          "#f8dca0",
        ) +
        stroke(
          "M356 270C376 262 384 284 368 288 358 288 358 276 366 276M214 270C234 262 242 284 226 288 216 288 216 276 224 276",
          5,
          "#f8dca0",
        ),
    )
  );
};

export const TECHS = {
  "Copper Jewelry": { seed: 235, draw: sevenCoils },
  "Copper Weapons": { seed: 236, draw: daggerAndSpearhead },
  "Copper Tools": { seed: 237, draw: standingTools },
};
