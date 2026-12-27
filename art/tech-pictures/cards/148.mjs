import { hide } from "../camp_parts.mjs";
import { blaze } from "../fire_and_stones.mjs";
import { tufts } from "../fur.mjs";
import { H, stroke, fill, spray, oval, dots, pigment, COAL, fineLines } from "../paint.mjs";
import { within, placed } from "../shapes.mjs";
import { rimmedLimbs, inked, fish } from "../small_parts.mjs";
import { bar, box } from "../workshop_parts.mjs";
import { townsman, sack } from "../trade_parts.mjs";
import { fighter } from "../realm_parts.mjs";

const saltedHide = () => {
  const salter = townsman(480, 330, 1.2, -1, {
    robe: "#2c7a9a",
    skin: "#8a4420",
    hair: "short",
    arms: [
      [
        [36, -96],
        [62, -76],
      ],
      [
        [54, -138],
        [104, -146],
      ],
    ],
  });
  const grains = tufts(12, 190, 80, 236, 380, 140, 0, 0).map(([x, y]) => [x, y]);
  return (
    spray(260, 280, 320, 170, "#fff0c8", 0.8) +
    pigment(
      salter.paint +
        `<g transform="translate(266 312) scale(2.05 .82) rotate(90)">${hide(0, 0, 1, 0, "#a8481c", `stroke="${COAL}" stroke-width="7"`)}</g>` +
        spray(250, 312, 190, 54, "#e88a50", 0.8) +
        spray(300, 300, 110, 34, "#ffffff", 0.9) +
        sack(556, 350, 0.86, "#f4ecd8", "#ffffff") +
        oval(556, 304, 24, 9, "#ffffff"),
    ) +
    fineLines(
      salter.lines +
        dots(grains.slice(0, 95), 4.4, "#ffffff") +
        dots(grains.slice(95), 3, "#fff4e4") +
        dots(
          tufts(8, 60, 300, 172, 66, 120, 0, 0).map(([x, y]) => [x, y]),
          4.2,
          "#ffffff",
        ),
    )
  );
};

const fishBarrel = () => {
  const body = "M70 120H350C376 200 376 310 350 388H70C44 310 44 200 70 120Z";
  const layer = (y, turn) =>
    [104, 212, 318]
      .map((x, k) =>
        fish(
          x + turn * 10,
          y,
          1.02,
          k % 2 ? 4 : -4,
          turn > 0 ? "#3a6a8a" : "#4a7a78",
          "#e8f0f0",
          turn,
        ),
      )
      .join("");
  const salt = (y) =>
    fill(`M40 ${y}q20 -9 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V${y + 22}H40Z`, "#ffffff");
  return (
    spray(220, 250, 250, 190, "#c8b89a", 0.8) +
    pigment(
      inked(body, "#8a4e24", "", 14) +
        within(
          fill("M94 136H326C346 206 346 304 326 372H94C74 304 74 206 94 136Z", COAL),
          fill("M40 120H380V390H40Z", "#c8dce4") +
            [176, 238, 300, 362].map((y, k) => salt(y - 38) + layer(y, k % 2 ? -1 : 1)).join(""),
        ) +
        stroke("M94 136H326C346 206 346 304 326 372H94C74 304 74 206 94 136Z", 8, COAL) +
        stroke("M58 178H92M58 326H92M328 178H364M328 326H364", 15, "#5a5f68") +
        placed(
          240,
          62,
          1,
          0,
          rimmedLimbs(
            [
              [
                [190, -52, 58],
                [90, -34, 48],
                [30, -4, 50],
              ],
              ...[-1, 0, 1, 2].map((k) => [
                [24 + k * 10, 8, 18],
                [2 + k * 15, 34, 15],
                [4 + k * 14, 56, 11],
              ]),
            ],
            "#b8683a",
          ),
        ) +
        stroke("M420 20C470 40 540 40 596 14", 11, "#8a5a2c") +
        [
          [450, 34, -4, 1],
          [540, 34, 5, 1.1],
        ]
          .map(([x, y, turn, size]) =>
            placed(
              x,
              y,
              size,
              turn,
              bar(0, 0, 0, 70, 7, "#e8d0a0", 6) +
                bar(0, 60, 0, 92, 15, "#f4ead4") +
                inked(
                  "M-12 88H12C22 130 56 170 44 226 30 262-30 262-44 226-56 170-22 130-12 88Z",
                  "#c84a34",
                  spray(-14, 180, 24, 50, "#ffb09a", 1) +
                    stroke("M-48 206Q0 240 48 206", 12, "#f8e8d8"),
                  11,
                ),
            ),
          )
          .join(""),
    ) +
    fineLines(
      dots(
        tufts(5, 60, 250, 92, 56, 50, 0, 0).map(([x, y]) => [x, y]),
        4,
        "#ffffff",
      ) +
        dots(
          tufts(9, 60, 250, 96, 56, 40, 0, 0).map(([x, y]) => [x, y]),
          2.4,
          "#8a98a0",
        ),
    )
  );
};

const whiteChamber = () => {
  const pillar = (x, w) =>
    inked(
      `M${x - w} 60 ${x - w * 0.55} 104V318L${x - w} 366H${x + w}L${x + w * 0.55} 318V104L${x + w} 60Z`,
      "#dcecf4",
      spray(x - w * 0.3, 200, w * 0.5, 150, "#ffffff", 1) +
        stroke(
          `M${x - w} 130 ${x + w} 158M${x - w} 190 ${x + w} 218M${x - w} 250 ${x + w} 278`,
          8,
          "#8ab0c8",
        ),
      10,
    );
  const miner = fighter(330, 372, 0.92, -1, {
    tunic: "#c8541c",
    skin: "#8a4420",
    held: placed(
      66,
      -176,
      1,
      30,
      bar(0, 54, 0, -30, 9, "#8a5028", 7) + inked("M-40-22Q0-46 40-22L0-28Z", "#5a5f68", "", 7),
    ),
    arms: [
      [
        [34, -112],
        [44, -136],
      ],
      [
        [40, -124],
        [58, -160],
      ],
    ],
  });
  const glints = tufts(21, 26, 60, 50, 480, 250, 0, 0);
  return (
    pigment(
      inked(
        "M30 372C16 230 40 120 130 66 220 20 390 16 470 64 566 120 588 230 570 372Z",
        "#a8c8d8",
        spray(300, 160, 230, 140, "#ffffff", 1),
        16,
      ) +
        [
          [150, 66],
          [214, 48],
          [276, 40],
          [340, 40],
          [402, 50],
          [456, 70],
        ]
          .map(([x, y], k) =>
            inked(
              `M${x - 17} ${y - 14}H${x + 17}L${x} ${y + 34 + (k % 2) * 18}Z`,
              "#ffffff",
              "",
              6,
              "#6a90a8",
            ),
          )
          .join("") +
        fill("M26 362C180 344 420 344 574 362V396H26Z", "#e8f4f8") +
        pillar(120, 42) +
        pillar(476, 42) +
        inked(
          "M216 366 226 250 262 208 306 236 320 366Z",
          "#ffffff",
          fill("M262 208 270 290 320 366 306 236Z", "#9abccc"),
          9,
        ) +
        miner.paint +
        bar(372, 384, 548, 384, 11, "#8a5028") +
        box(396, 326, 52, 48, "#ffffff", spray(430, 360, 24, 24, "#8ab0c8", 0.9), 8) +
        box(456, 330, 50, 44, "#f0f8fc", spray(490, 360, 24, 24, "#8ab0c8", 0.9), 8) +
        box(428, 286, 48, 42, "#ffffff", "", 8) +
        spray(200, 330, 90, 80, "#ffc040", 1) +
        inked("M172 372H222L212 350H182Z", "#c8641c", "", 7) +
        blaze(198, 350, 0.38),
    ) +
    fineLines(
      miner.lines +
        stroke(
          glints.map(([x, y]) => `M${x - 8} ${y}h16M${x} ${y - 8}v16`).join(""),
          3.6,
          "#ffffff",
        ),
    )
  );
};

export const TECHS = {
  "Salting Leather": { seed: 441, draw: saltedHide },
  "Salting Food": { seed: 442, draw: fishBarrel },
  "Salt Mine": { seed: 443, draw: whiteChamber },
};
