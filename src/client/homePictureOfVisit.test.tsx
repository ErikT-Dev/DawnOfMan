import { beforeEach, expect, it } from "vitest";
import { homePictureOfVisit } from "./homePictureOfVisit";

const STORAGES = { tab: window.sessionStorage, browser: window.localStorage };

function pictureOfNewVisit(random: number): string {
  window.sessionStorage.clear();
  return homePictureOfVisit(STORAGES, () => random);
}

beforeEach(() => {
  window.sessionStorage.clear();
  window.localStorage.clear();
});

it("shows the sunrise hunt on the first visit", () => {
  expect(pictureOfNewVisit(0.99)).toBe("dawn");
});

it("keeps the picture while the visit lasts", () => {
  pictureOfNewVisit(0);
  const picture = pictureOfNewVisit(0);
  expect(homePictureOfVisit(STORAGES, () => 0.99)).toBe(picture);
});

it("shows a random picture other than the last on every later visit", () => {
  pictureOfNewVisit(0);
  expect(pictureOfNewVisit(0)).toBe("camp");
  expect(pictureOfNewVisit(0)).toBe("dawn");
  expect(pictureOfNewVisit(0.99)).toBe("cave");
  expect(pictureOfNewVisit(0.99)).toBe("camp");
});
