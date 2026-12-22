const MIN_CLICK_TARGET_PX = 24;

const REFERENCE_STYLE = [
  "<style>",
  `a[href^="#"]:not(nav a){display:inline-block;min-width:${String(MIN_CLICK_TARGET_PX)}px;min-height:${String(MIN_CLICK_TARGET_PX)}px;text-align:center}`,
  "</style>",
].join("\n");

export function withRuleReferenceTargets(page: string): string {
  return page.replace("</head>", `${REFERENCE_STYLE}\n</head>`);
}
