import { HOME_PICTURES } from "./HOME_PICTURES";
import type { HomePicture } from "./HomePicture";

const HOME_PICTURE_KEY = "dawn-of-man.home-picture";
const FIRST_PICTURE: HomePicture = "dawn";

type VisitStorages = {
  readonly tab: Storage;
  readonly browser: Storage;
};

function pictureKeptIn(storage: Storage): HomePicture | undefined {
  const kept = storage.getItem(HOME_PICTURE_KEY);
  return HOME_PICTURES.find((picture) => picture === kept);
}

function pictureAfter(last: HomePicture | undefined, random: () => number): HomePicture {
  if (last === undefined) {
    return FIRST_PICTURE;
  }
  const others = HOME_PICTURES.filter((picture) => picture !== last);
  return others[Math.floor(random() * others.length)] ?? FIRST_PICTURE;
}

export function homePictureOfVisit(
  { tab, browser }: VisitStorages,
  random: () => number,
): HomePicture {
  const picture = pictureKeptIn(tab) ?? pictureAfter(pictureKeptIn(browser), random);
  tab.setItem(HOME_PICTURE_KEY, picture);
  browser.setItem(HOME_PICTURE_KEY, picture);
  return picture;
}
