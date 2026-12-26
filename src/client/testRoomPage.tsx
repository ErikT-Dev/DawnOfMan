import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { readBrowserSiteStatus } from "../hosts/readBrowserSiteStatus";
import { requestTestRoom } from "../hosts/requestTestRoom";
import { browserSessionTokenStore } from "./browserSessionTokenStore";
import { HomeScenery } from "./HomeScenery";
import { LargeScreenPage } from "./LargeScreenPage";
import { PageOutsideMaintenance } from "./PageOutsideMaintenance";
import { TestRoomPanel } from "./TestRoomPanel";
import { showHomePicture } from "./showHomePicture";
import "./loadSiteStyles";

function mountTestRoomPage(): void {
  const rootElement = document.getElementById("root");
  if (rootElement === null) {
    throw new Error("The page has no #root element to mount the test room page in.");
  }
  const tokens = browserSessionTokenStore(window.localStorage);
  createRoot(rootElement).render(
    <StrictMode>
      <LargeScreenPage>
        <HomeScenery />
        <PageOutsideMaintenance readStatus={readBrowserSiteStatus}>
          <TestRoomPanel
            isLoggedIn={tokens.read() !== null}
            onRequest={async (secret, size) => {
              const token = tokens.read();
              return token === null
                ? "not_logged_in"
                : requestTestRoom(async (url, init) => fetch(url, init), { secret, token, size });
            }}
            onCreated={() => {
              window.location.assign("/");
            }}
          />
        </PageOutsideMaintenance>
      </LargeScreenPage>
    </StrictMode>,
  );
}

showHomePicture();
mountTestRoomPage();
