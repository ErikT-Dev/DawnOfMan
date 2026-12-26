import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import type { MaintenanceFetch } from "../hosts/MaintenanceFetch";
import { requestMaintenance } from "../hosts/requestMaintenance";
import { requestMaintenancePass } from "../hosts/requestMaintenancePass";
import { HomeScenery } from "./HomeScenery";
import { LargeScreenPage } from "./LargeScreenPage";
import { MaintenancePanel } from "./MaintenancePanel";
import type { MaintenanceRequests } from "./MaintenanceRequests";
import { showHomePicture } from "./showHomePicture";
import "./loadSiteStyles";

async function fetchSite(...[url, init]: Parameters<MaintenanceFetch>): Promise<Response> {
  return fetch(url, init);
}

const REQUESTS: MaintenanceRequests = {
  ask: async (secret, wanted) => requestMaintenance(fetchSite, secret, wanted),
  takePass: async (secret) => requestMaintenancePass(fetchSite, secret),
};

function mountMaintenancePage(): void {
  const rootElement = document.getElementById("root");
  if (rootElement === null) {
    throw new Error("The page has no #root element to mount the maintenance page in.");
  }
  createRoot(rootElement).render(
    <StrictMode>
      <LargeScreenPage>
        <HomeScenery />
        <MaintenancePanel requests={REQUESTS} />
      </LargeScreenPage>
    </StrictMode>,
  );
}

showHomePicture();
mountMaintenancePage();
