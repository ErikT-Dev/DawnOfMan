import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { readContactAddress } from "../hosts/readContactAddress";
import { LargeScreenPage } from "./LargeScreenPage";
import { PrivacyNotice } from "./PrivacyNotice";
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
        <PrivacyNotice contactAddress={contactAddress} />
      </LargeScreenPage>
    </StrictMode>,
  );
}

mountPrivacyNotice();
