import { homePictureOfVisit } from "./homePictureOfVisit";

export function showHomePicture(): void {
  const picture = homePictureOfVisit(
    { tab: window.sessionStorage, browser: window.localStorage },
    Math.random,
  );
  document.documentElement.style.setProperty(
    "--home-picture",
    `url("/backgrounds/${picture}.webp")`,
  );
}
