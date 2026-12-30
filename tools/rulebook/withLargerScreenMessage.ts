import { MIN_SCREEN_WIDTH } from "../../src/client/MIN_SCREEN_WIDTH.ts";
import { siteMessageStyle } from "./siteMessageStyle.ts";

const MESSAGE_CLASS = "larger-screen-message";

const MESSAGE_STYLE = [
  "<style>",
  `.${MESSAGE_CLASS}{display:none}`,
  `@media (max-width:${String(MIN_SCREEN_WIDTH - 0.02)}px){`,
  `body>:not(.${MESSAGE_CLASS}){display:none!important}`,
  siteMessageStyle(MESSAGE_CLASS),
  `.${MESSAGE_CLASS} div{align-items:center;text-align:center}`,
  `.${MESSAGE_CLASS} img{width:75px;height:70px;filter:var(--shadow-around-title)}`,
  "}",
  "</style>",
].join("\n");

const MESSAGE = [
  `<section class="${MESSAGE_CLASS}"><div>`,
  '<img src="/painted-tent.svg" alt="">',
  "<h1>Dawn of Man needs a larger screen.</h1>",
  `<p>Please use a browser window at least ${String(MIN_SCREEN_WIDTH)} pixels wide.</p>`,
  "</div></section>",
].join("\n");

export function withLargerScreenMessage(page: string): string {
  return page
    .replace("</head>", `${MESSAGE_STYLE}\n</head>`)
    .replace("<body>", `<body>\n${MESSAGE}`);
}
