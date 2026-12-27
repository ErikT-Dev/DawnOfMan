import { lazy, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserSiteListsFollower } from "../hosts/createBrowserSiteListsFollower";
import { createHumanCheckSettingsReader } from "../hosts/createHumanCheckSettingsReader";
import { createSitePost } from "../hosts/createSitePost";
import { openRemoteGameHost } from "../hosts/openRemoteGameHost";
import { App } from "./App";
import { browserFindPanelMemory } from "./browserFindPanelMemory";
import { browserSessionTokenStore } from "./browserSessionTokenStore";
import { createTurnstileWidgetOpener } from "./createTurnstileWidgetOpener";
import { HumanCheck } from "./HumanCheck";
import { HumanCheckDesk } from "./HumanCheckDesk";
import { SiteStore } from "./SiteStore";
import { showHomePicture } from "./showHomePicture";
import "./loadSiteStyles";

const LazyGameMap = lazy(async () => {
  const { GameMap } = await import("./map/GameMap");
  return { default: GameMap };
});

function mountApp(): void {
  const rootElement = document.getElementById("root");
  if (rootElement === null) {
    throw new Error("The page has no #root element to mount the app in.");
  }
  const humanCheckDesk = new HumanCheckDesk();
  const openHumanCheckWidget = createTurnstileWidgetOpener(
    createHumanCheckSettingsReader(async (url) => fetch(url)),
  );
  const siteStore = new SiteStore({
    post: createSitePost(async (url, init) => fetch(url, init)),
    tokens: browserSessionTokenStore(window.localStorage),
    askHumanCheck: humanCheckDesk.ask,
    followSiteLists: createBrowserSiteListsFollower(),
  });
  const gameParts = {
    openGameHost: openRemoteGameHost,
    GameMap: LazyGameMap,
    findPanelMemory: browserFindPanelMemory(window.localStorage),
  };
  createRoot(rootElement).render(
    <StrictMode>
      <App
        siteStore={siteStore}
        gameParts={gameParts}
        humanCheck={<HumanCheck desk={humanCheckDesk} openWidget={openHumanCheckWidget} />}
        onReload={() => {
          window.location.reload();
        }}
      />
    </StrictMode>,
  );
}

showHomePicture();
mountApp();
