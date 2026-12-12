import { lazy, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createSitePost } from "../hosts/createSitePost";
import { openRemoteGameHost } from "../hosts/openRemoteGameHost";
import { App } from "./App";
import { browserSessionTokenStore } from "./browserSessionTokenStore";
import { SiteStore } from "./SiteStore";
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
  const siteStore = new SiteStore({
    post: createSitePost(async (url, init) => fetch(url, init)),
    tokens: browserSessionTokenStore(window.localStorage),
  });
  createRoot(rootElement).render(
    <StrictMode>
      <App
        siteStore={siteStore}
        gameParts={{ openGameHost: openRemoteGameHost, GameMap: LazyGameMap }}
        onReload={() => {
          window.location.reload();
        }}
      />
    </StrictMode>,
  );
}

mountApp();
