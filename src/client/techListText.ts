function timesText(times: number): string {
  return times === 2 ? " (twice)" : ` (${String(times)} times)`;
}

export function techListText(techs: ReadonlyArray<string>): string {
  const names = techs.filter((tech, index) => techs.indexOf(tech) === index);
  const named = names.map((name) => {
    const times = techs.filter((tech) => tech === name).length;
    return times === 1 ? name : `${name}${timesText(times)}`;
  });
  return `From ${named.join(", ")}`;
}
