import { MIN_SCREEN_WIDTH } from "../../src/client/MIN_SCREEN_WIDTH.ts";

const MESSAGE_CLASS = "larger-screen-message";

const MESSAGE_STYLE = [
  "<style>",
  `.${MESSAGE_CLASS}{display:none}`,
  `@media (max-width:${String(MIN_SCREEN_WIDTH - 0.02)}px){`,
  `body>:not(.${MESSAGE_CLASS}){display:none!important}`,
  `.${MESSAGE_CLASS}{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:100vh;padding:24px;text-align:center}`,
  `.${MESSAGE_CLASS} h1{margin:0;font-family:var(--font-heading)}`,
  `.${MESSAGE_CLASS} p{margin:0;color:var(--soft)}`,
  "}",
  "</style>",
].join("\n");

const MESSAGE = [
  `<section class="${MESSAGE_CLASS}">`,
  "<h1>Dawn of Man needs a larger screen.</h1>",
  `<p>Please use a browser window at least ${String(MIN_SCREEN_WIDTH)} pixels wide.</p>`,
  "</section>",
].join("\n");

export function withLargerScreenMessage(page: string): string {
  return page
    .replace("</head>", `${MESSAGE_STYLE}\n</head>`)
    .replace("<body>", `<body>\n${MESSAGE}`);
}
