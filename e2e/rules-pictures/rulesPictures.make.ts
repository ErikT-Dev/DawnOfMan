import type { Page } from "@playwright/test";
import sharp from "sharp";
import { hexCentre } from "../../src/client/hexCentre";
import type { ScreenOffset } from "../../src/client/map/ScreenOffset";
import type { ScreenSize } from "../../src/client/map/ScreenSize";
import { createMatch } from "../../src/rules/createMatch";
import { viewFor } from "../../src/rules/viewFor";
import type { HexKey } from "../../src/shared/HexKey";
import { mapViewButtons } from "../mapViewButtons";
import { playerOn } from "../playerOn";
import { secondWindow } from "../secondWindow";
import { showMadeUpView } from "../showMadeUpView";
import { showWholeFog } from "../showWholeFog";
import { startMatch } from "../startMatch";
import { steadyMapPicture } from "../steadyMapPicture";
import { test } from "../test";
import { MAP_ALONE } from "./MAP_ALONE";
import { RULES_PICTURES } from "./RULES_PICTURES";
import { screenPlaceOnMap } from "./screenPlaceOnMap";

type PlacedName = ScreenOffset & { readonly name: string };

const FOLDER = "docs/design/map";
const TRIBES = 3;
const ISLAND_SEED = 221;
const SCREEN: ScreenSize = { width: 1920, height: 1080 };
const PICTURE_WIDTH = 1920;
const JPEG_QUALITY = 84;
const NAME_BELOW_TILE = 1.42;
const NAME_SIZE = 0.022;
const MARGIN = { beside: 1.75, above: 1.6, below: 1.95 };

function frameAround(hexes: ReadonlyArray<HexKey>, stepsIn: number): ScreenOffset & ScreenSize {
  const centres = hexes.map(hexCentre);
  const across = centres.map(([x]) => x);
  const down = centres.map(([, y]) => y);
  const first = screenPlaceOnMap(
    [Math.min(...across) - MARGIN.beside, Math.min(...down) - MARGIN.above],
    SCREEN,
    stepsIn,
  );
  const last = screenPlaceOnMap(
    [Math.max(...across) + MARGIN.beside, Math.max(...down) + MARGIN.below],
    SCREEN,
    stepsIn,
  );
  return { ...first, width: last.x - first.x, height: last.y - first.y };
}

async function showOnlyMapAndNames(
  page: Page,
  names: ReadonlyArray<PlacedName>,
  size: number,
): Promise<void> {
  await page.evaluate(
    async ({ placed, fontSize }) => {
      document.body.classList.add("picture");
      for (const { name, x, y } of placed) {
        const label = document.createElement("span");
        label.className = "name";
        label.textContent = name;
        label.style.fontSize = `${String(fontSize)}px`;
        label.style.left = `${String(x)}px`;
        label.style.top = `${String(y)}px`;
        document.body.append(label);
      }
      await document.fonts.load('20px "Painted Hand"');
      await document.fonts.ready;
    },
    { placed: names, fontSize: size },
  );
}

test("the pictures of the rules page", async ({ page, browser, baseURL }) => {
  test.setTimeout(300_000);
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
  await bob.page.close();
  for (const { file, matchFrom, named, stepsIn } of RULES_PICTURES) {
    const { state } = createMatch(TRIBES, ISLAND_SEED, Date.now());
    const match = { ...matchFrom(state), events: [] };
    await showMadeUpView(page, viewFor(match, match.turn, 0));
    await page.addStyleTag({ content: MAP_ALONE });
    await showWholeFog(page);
    for (let step = 0; step < stepsIn; step += 1) {
      await mapViewButtons(page).getByRole("button", { name: "Zoom in" }).click();
    }
    await steadyMapPicture(page);
    const clip = frameAround(
      match.hexes.map(({ at }) => at),
      stepsIn,
    );
    const names = named.map(({ at, name }) => {
      const [across, down] = hexCentre(at);
      return { name, ...screenPlaceOnMap([across, down + NAME_BELOW_TILE], SCREEN, stepsIn) };
    });
    await showOnlyMapAndNames(page, names, clip.width * NAME_SIZE);
    await sharp(await page.screenshot({ clip }))
      .resize({ width: PICTURE_WIDTH })
      .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
      .toFile(`${FOLDER}/${file}`);
  }
});
