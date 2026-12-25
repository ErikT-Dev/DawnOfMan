const PLACES = ["1st", "2nd", "3rd"];

export function placeText(place: number): string {
  return PLACES[place - 1] ?? `${String(place)}th`;
}
