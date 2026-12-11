import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/designTokens.css";

function mountApp(): void {
  const rootElement = document.getElementById("root");
  if (rootElement === null) {
    throw new Error("The page has no #root element to mount the app in.");
  }
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

mountApp();
