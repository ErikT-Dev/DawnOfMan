import { describe, expect, it } from "vitest";
import { withMaintenanceMessage } from "./withMaintenanceMessage.ts";

const PAGE = "<html>\n<head>\n</head>\n<body>\n<main>Rules</main>\n</body>\n</html>";

describe("the rules page during maintenance", () => {
  it("asks the site once and can show the message in place of the rules", () => {
    const page = withMaintenanceMessage(PAGE);
    expect(page.match(/fetch\(/gu)).toHaveLength(1);
    expect(page).toContain('fetch("/api/site-status"');
    expect(page).toContain('<body>\n<main class="maintenance-message"><div>');
    expect(page).toContain("<h1>Dawn of Man is closed for maintenance.</h1>");
    expect(page).toContain(">Try again</button>");
    expect(page).toContain("<main>Rules</main>");
  });
});
