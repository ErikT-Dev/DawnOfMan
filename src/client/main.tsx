import { lazy, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserPlayersOnlineFollower } from "../hosts/createBrowserPlayersOnlineFollower";
import { createHumanCheckSettingsReader } from "../hosts/createHumanCheckSettingsReader";
import { createSitePost } from "../hosts/createSitePost";
import { openRemoteGameHost } from "../hosts/openRemoteGameHost";
import { App } from "./App";
import { browserSessionTokenStore } from "./browserSessionTokenStore";
import { createTurnstileWidgetOpener } from "./createTurnstileWidgetOpener";
import { HumanCheck } from "./HumanCheck";
import { HumanCheckDesk } from "./HumanCheckDesk";
import { SiteStore } from "./SiteStore";
import "@fontsource/alegreya-sans/latin-400.css";
import "@fontsource/alegreya-sans/latin-500.css";
import "@fontsource/alegreya-sans/latin-700.css";
import "@fontsource/alegreya-sc/latin-500.css";
import "@fontsource/alegreya-sc/latin-700.css";
import "./styles/designTokens.css";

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
    followPlayersOnline: createBrowserPlayersOnlineFollower(),
  });
  createRoot(rootElement).render(
    <StrictMode>
      <App
        siteStore={siteStore}
        gameParts={{ openGameHost: openRemoteGameHost, GameMap: LazyGameMap }}
        humanCheck={<HumanCheck desk={humanCheckDesk} openWidget={openHumanCheckWidget} />}
        onReload={() => {
          window.location.reload();
        }}
      />
    </StrictMode>,
  );
}

mountApp();
