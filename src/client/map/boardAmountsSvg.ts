import { iconColourToken } from "../icons/iconColourToken";
import { readDesignToken } from "../readDesignToken";
import { signedAmount } from "../signedAmount";
import { BOARD_WIDTH } from "./BOARD_SIZE";
import type { BoardAmount } from "./BoardAmount";
import { daubSvg } from "./daubSvg";
import { iconSvgGroup } from "./iconSvgGroup";

type AmountRow = {
  readonly amounts: ReadonlyArray<BoardAmount>;
  readonly centreY: number;
  readonly largestScale: number;
};

const MOST_IN_ONE_ROW = 3;
const ONE_ROW = { centreY: 88, largestScale: 1 };
const TWO_ROWS = [
  { centreY: 74, largestScale: 0.64 },
  { centreY: 96, largestScale: 0.64 },
] as const;
const ROOM = 164;
const DISC_RADIUS = 16;
const TEXT_LEFT = 36;
const CHARACTER_WIDTH = 21;
const ITEM_GAP = 14;
const FONT =
  'font-family="\'Alegreya Sans\', \'Segoe UI\', Arial, sans-serif" font-weight="800" font-size="33"';

function amountWidth({ amount }: BoardAmount): number {
  return TEXT_LEFT + signedAmount(amount).length * CHARACTER_WIDTH;
}

function amountItem(item: BoardAmount, left: number): string {
  const width = amountWidth(item);
  const disc = { centreX: left + DISC_RADIUS, centreY: 0 };
  const colour = readDesignToken(iconColourToken(item.name, "own-light") ?? "--colour-icon");
  const improved = {
    centreX: left + width / 2,
    centreY: 0,
    radiusX: width / 2 + 11,
    radiusY: 20,
    colour: readDesignToken("--colour-board-improved"),
  };
  return [
    item.isImproved ? daubSvg(improved) : "",
    daubSvg({
      ...disc,
      radiusX: DISC_RADIUS + 0.5,
      radiusY: DISC_RADIUS,
      colour: readDesignToken("--colour-board-daub"),
    }),
    iconSvgGroup(item.name, { ...disc, size: 23, colour }),
    `<text x="${String(left + TEXT_LEFT)}" y="11.5" ${FONT} fill="${readDesignToken("--colour-board-ink")}">${signedAmount(item.amount)}</text>`,
  ].join("");
}

function leftOf(widths: ReadonlyArray<number>, index: number): number {
  return widths.slice(0, index).reduce((sum, width) => sum + width + ITEM_GAP, 0);
}

function rowSvg({ amounts, centreY, largestScale }: AmountRow): string {
  const widths = amounts.map(amountWidth);
  const total = leftOf(widths, widths.length) - ITEM_GAP;
  const scale = Math.min(largestScale, ROOM / Math.max(total, 1));
  const items = amounts.map((item, index) => amountItem(item, leftOf(widths, index)));
  const left = (BOARD_WIDTH - total * scale) / 2;
  return `<g transform="translate(${left.toFixed(1)} ${String(centreY)}) scale(${scale.toFixed(3)})">${items.join("")}</g>`;
}

export function boardAmountsSvg(amounts: ReadonlyArray<BoardAmount>): string {
  if (amounts.length <= MOST_IN_ONE_ROW) {
    return rowSvg({ amounts, ...ONE_ROW });
  }
  const half = Math.ceil(amounts.length / 2);
  const [upper, lower] = TWO_ROWS;
  return (
    rowSvg({ amounts: amounts.slice(0, half), ...upper }) +
    rowSvg({ amounts: amounts.slice(half), ...lower })
  );
}
