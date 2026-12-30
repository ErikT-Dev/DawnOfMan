import { MAINTENANCE_TEXTS } from "../../src/client/MAINTENANCE_TEXTS.ts";
import { MIN_SCREEN_WIDTH } from "../../src/client/MIN_SCREEN_WIDTH.ts";
import { SITE_STATUS_PATH } from "../../src/shared/SITE_STATUS_PATH.ts";
import { siteMessageStyle } from "./siteMessageStyle.ts";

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
  siteMessageStyle(`${CLOSED_CLASS} .${MESSAGE_CLASS}`),
  `.${MESSAGE_CLASS} button{align-self:flex-start;min-height:36px;padding:8px 32px;border:0 solid transparent;border-radius:10px;border-image:url("/button-panels/ochre-edge.webp") 24/12px/3px round;background:url("/button-panels/ochre.webp") 0 0/240px #c9862f;color:#160d06;font:20px/1.2 var(--font-painted);cursor:pointer}`,
  `.${MESSAGE_CLASS} button:hover{filter:brightness(1.2)}`,
  `.${MESSAGE_CLASS} button:focus-visible{outline:2px solid var(--focus);outline-offset:4px}`,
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
  `<main class="${MESSAGE_CLASS}"><div>`,
  `<h1>${MAINTENANCE_TEXTS.heading}</h1>`,
  `<p>${MAINTENANCE_TEXTS.text}</p>`,
  `<button type="button" onclick="location.reload()">${MAINTENANCE_TEXTS.button}</button>`,
  "</div></main>",
].join("\n");

export function withMaintenanceMessage(page: string): string {
  return page.replace("</head>", `${HEAD}\n</head>`).replace("<body>", `<body>\n${MESSAGE}`);
}
