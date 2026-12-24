import { expect, type Page } from "@playwright/test";
import { REASON_TEXTS } from "../src/client/REASON_TEXTS";
import type { HexKey } from "../src/shared/HexKey";

const STAY = "Stay where it is";
const MOST_NEIGHBOURS = 6;
const MOST_TURNED_UP = 2;
const UNIT_ON = /^Human on (?<hex>.+)$/u;
const FACE_DOWN_AT = /^Face-down hex (?<q>-?\d+),(?<r>-?\d+)$/u;

type ScoutedMove = {
  readonly turnedUp: ReadonlyArray<HexKey>;
  readonly movedFrom: string;
  readonly movedTo: string;
};

type ScoutChoice = {
  readonly unit: string;
  readonly firstIndex: number;
  readonly moveIndex: number;
};

type ScoutOutcome =
  | { readonly kind: "moved"; readonly scouted: ScoutedMove }
  | { readonly kind: "rejected" }
  | { readonly kind: "no_choice" };

async function choiceNames(page: Page, list: string): Promise<ReadonlyArray<string>> {
  return page.getByRole("list", { name: list, exact: true }).getByRole("button").allInnerTexts();
}

async function choose(page: Page, list: string, name: string): Promise<void> {
  await page
    .getByRole("list", { name: list, exact: true })
    .getByRole("button", { name, exact: true })
    .click();
}

function hexKeyOf(name: string): HexKey {
  const groups = FACE_DOWN_AT.exec(name)?.groups;
  expect(groups).toBeDefined();
  return `${Number(groups?.["q"])},${Number(groups?.["r"])}`;
}

async function turnUpSecond(page: Page, firsts: ReadonlyArray<string>): Promise<string | null> {
  const second = page.getByRole("list", { name: "Turn up second", exact: true });
  await expect(second.or(page.getByRole("list", { name: "Move onto", exact: true }))).toBeVisible();
  if (!(await second.isVisible())) {
    return null;
  }
  const seconds = await choiceNames(page, "Turn up second");
  const pick = seconds.find((name) => firsts.includes(name)) ?? seconds[0] ?? "";
  await choose(page, "Turn up second", pick);
  return pick;
}

async function waitForOutcome(page: Page, unit: string): Promise<"moved" | "rejected"> {
  async function outcome(): Promise<"moved" | "rejected" | "pending"> {
    if ((await page.getByRole("alert").count()) > 0) {
      return "rejected";
    }
    const units = await choiceNames(page, "Your units");
    return units.includes(unit) ? "pending" : "moved";
  }
  await expect.poll(outcome).not.toBe("pending");
  return (await outcome()) === "moved" ? "moved" : "rejected";
}

async function movedUnitHex(page: Page, before: ReadonlyArray<string>): Promise<string> {
  const after = await choiceNames(page, "Your units");
  const moved = after.find((name) => !before.includes(name)) ?? "";
  const hex = UNIT_ON.exec(moved)?.groups?.["hex"];
  expect(hex).toBeDefined();
  return hex ?? "";
}

async function dismissRejection(page: Page): Promise<void> {
  await expect(page.getByRole("alert")).toHaveText(REASON_TEXTS.cannot_enter);
  await page.getByRole("button", { name: "Dismiss" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
}

async function stopScouting(page: Page, unit: string): Promise<void> {
  await page.getByRole("button", { name: "Cancel scouting" }).click();
  await choose(page, "Your units", unit);
}

async function tryScout(page: Page, choice: ScoutChoice): Promise<ScoutOutcome> {
  const before = await choiceNames(page, "Your units");
  await choose(page, "Your units", choice.unit);
  await page.getByRole("button", { name: "Scout", exact: true }).click();
  const firsts = await choiceNames(page, "Turn up first");
  const first = firsts[choice.firstIndex];
  if (first === undefined) {
    await stopScouting(page, choice.unit);
    return { kind: "no_choice" };
  }
  await choose(page, "Turn up first", first);
  const second = await turnUpSecond(page, firsts);
  const targets = (await choiceNames(page, "Move onto")).filter((name) => name !== STAY);
  const target = targets[choice.moveIndex];
  if (target === undefined) {
    await stopScouting(page, choice.unit);
    return { kind: "no_choice" };
  }
  await choose(page, "Move onto", target);
  if ((await waitForOutcome(page, choice.unit)) === "rejected") {
    await dismissRejection(page);
    return { kind: "rejected" };
  }
  const turnedUp = [first, ...(second === null ? [] : [second])].map(hexKeyOf);
  const movedFrom = UNIT_ON.exec(choice.unit)?.groups?.["hex"] ?? "";
  const movedTo = await movedUnitHex(page, before);
  return { kind: "moved", scouted: { turnedUp, movedFrom, movedTo } };
}

async function scoutWith(page: Page, unit: string): Promise<ScoutedMove | null> {
  for (let firstIndex = 0; firstIndex < MOST_NEIGHBOURS; firstIndex += 1) {
    for (let moveIndex = 0; moveIndex < MOST_TURNED_UP; moveIndex += 1) {
      const outcome = await tryScout(page, { unit, firstIndex, moveIndex });
      if (outcome.kind === "moved") {
        return outcome.scouted;
      }
    }
  }
  return null;
}

export async function scoutAndMove(page: Page): Promise<ScoutedMove> {
  for (const unit of await choiceNames(page, "Your units")) {
    const scouted = await scoutWith(page, unit);
    if (scouted !== null) {
      return scouted;
    }
  }
  throw new Error("no scout with a move was accepted for any unit");
}
