function cellsOf(line: string): ReadonlyArray<string> {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.replaceAll("*", "").trim());
}

export function readPhaseStatuses(planOverview: string): ReadonlyMap<string, string> {
  const lines = planOverview.split(/\r?\n/);
  const headerAt = lines.findIndex((line) => {
    const cells = cellsOf(line);
    return line.trim().startsWith("|") && cells.includes("#") && cells.includes("Status");
  });
  if (headerAt === -1) {
    return new Map();
  }
  const header = cellsOf(lines[headerAt] ?? "");
  const idColumn = header.indexOf("#");
  const statusColumn = header.indexOf("Status");
  const statuses = new Map<string, string>();
  for (const line of lines.slice(headerAt + 2)) {
    if (!line.trim().startsWith("|")) {
      break;
    }
    const cells = cellsOf(line);
    const id = cells[idColumn] ?? "";
    if (id !== "") {
      statuses.set(id, (cells[statusColumn] ?? "").toLowerCase());
    }
  }
  return statuses;
}
