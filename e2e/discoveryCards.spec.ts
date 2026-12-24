import { ABILITY_CARD_IN_ROW } from "./ABILITY_CARD_IN_ROW";
import { checkScreen } from "./checkScreen";
import { MASTER_CARD_IN_ROW } from "./MASTER_CARD_IN_ROW";
import { matchAt } from "./matchAt";
import { takeAMasterCard } from "./takeAMasterCard";
import { test } from "./test";
import { useAnAbility } from "./useAnAbility";

const TEST_TIME_MS = 180_000;

test("a player takes a card from the row, discovers two of its techs and masters one", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const match = await matchAt({ browser, page, baseURL, request }, MASTER_CARD_IN_ROW);
  await takeAMasterCard(match.page, match.found);
  await checkScreen(match.page, testInfo, "card-mastered");
});

test("a player takes a card with an ability, discovers the ability and uses it", async ({
  page,
  browser,
  baseURL,
  request,
}, testInfo) => {
  test.setTimeout(TEST_TIME_MS);
  const match = await matchAt({ browser, page, baseURL, request }, ABILITY_CARD_IN_ROW);
  await useAnAbility(match.page, match.found);
  await checkScreen(match.page, testInfo, "ability-used");
});
