import { MAINTENANCE_TEXTS } from "../../src/client/MAINTENANCE_TEXTS.ts";
import { MIN_SCREEN_WIDTH } from "../../src/client/MIN_SCREEN_WIDTH.ts";
import { SITE_STATUS_PATH } from "../../src/shared/SITE_STATUS_PATH.ts";

const MESSAGE_CLASS = "maintenance-message";
const ASKING_CLASS = "asking-site";
const CLOSED_CLASS = "site-closed";
const ANSWERS_WITHIN_MS = 5_000;

const HEAD = [
  "<style>",
  `.${MESSAGE_CLASS}{display:none}`,
  `.${ASKING_CLASS} body{visibility:hidden}`,
  `@media (min-width:${String(MIN_SCREEN_WIDTH)}px){`,
  `.${CLOSED_CLASS} body>:not(.${MESSAGE_CLASS}){display:none!important}`,
  `.${CLOSED_CLASS} .${MESSAGE_CLASS}{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;min-height:100vh;padding:24px;text-align:center}`,
  `.${MESSAGE_CLASS} h1{margin:0;font-family:var(--font-heading);font-size:40px}`,
  `.${MESSAGE_CLASS} p{margin:0;color:var(--soft)}`,
  `.${MESSAGE_CLASS} button{min-height:40px;padding:0 24px;border:1px solid var(--ochre);border-radius:6px;background:var(--ochrebg);color:var(--ink);font:inherit;cursor:pointer}`,
  "}",
  "</style>",
  "<script>",
  "{",
  "const page = document.documentElement;",
  `page.classList.add("${ASKING_CLASS}");`,
  `fetch("${SITE_STATUS_PATH}", { signal: AbortSignal.timeout(${String(ANSWERS_WITHIN_MS)}) })`,
  ".then((answer) => answer.json())",
  `.then((status) => page.classList.toggle("${CLOSED_CLASS}", status.isUnderMaintenance === true))`,
  ".catch(() => undefined)",
  `.finally(() => page.classList.remove("${ASKING_CLASS}"));`,
  "}",
  "</script>",
].join("\n");

const MESSAGE = [
  `<main class="${MESSAGE_CLASS}">`,
  `<h1>${MAINTENANCE_TEXTS.heading}</h1>`,
  `<p>${MAINTENANCE_TEXTS.text}</p>`,
  `<button type="button" onclick="location.reload()">${MAINTENANCE_TEXTS.button}</button>`,
  "</main>",
].join("\n");

export function withMaintenanceMessage(page: string): string {
  return page.replace("</head>", `${HEAD}\n</head>`).replace("<body>", `<body>\n${MESSAGE}`);
}
