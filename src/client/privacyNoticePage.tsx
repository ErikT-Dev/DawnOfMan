import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { readBrowserSiteStatus } from "../hosts/readBrowserSiteStatus";
import { readContactAddress } from "../hosts/readContactAddress";
import { HomeScenery } from "./HomeScenery";
import { LargeScreenPage } from "./LargeScreenPage";
import { PageOutsideMaintenance } from "./PageOutsideMaintenance";
import { PrivacyNotice } from "./PrivacyNotice";
import { showHomePicture } from "./showHomePicture";
import "./loadSiteStyles";

function mountPrivacyNotice(): void {
  const rootElement = document.getElementById("root");
  if (rootElement === null) {
    throw new Error("The page has no #root element to mount the privacy notice in.");
  }
  const contactAddress = readContactAddress(async (url) => fetch(url));
  createRoot(rootElement).render(
    <StrictMode>
      <LargeScreenPage>
        <HomeScenery />
        <PageOutsideMaintenance readStatus={readBrowserSiteStatus}>
          <PrivacyNotice contactAddress={contactAddress} />
        </PageOutsideMaintenance>
      </LargeScreenPage>
    </StrictMode>,
  );
}

showHomePicture();
mountPrivacyNotice();
