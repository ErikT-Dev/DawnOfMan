const STRONGEST_PAINT = 0.165;
const STRONGEST_BESIDE_RED_AND_YELLOW = 0.05;
const STRONGEST_GREEN_OR_BLUE = 0.025;
const YELLOW_ENDS_AT = 105;
const GREEN_STARTS_AT = 140;
const BLUE_ENDS_AT = 300;

function lightOf(channel: number): number {
  const share = channel / 255;
  return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
}

function strengthAndHueOf(red: number, green: number, blue: number) {
  const [r, g, b] = [lightOf(red), lightOf(green), lightOf(blue)];
  const long = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const middle = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const short = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const greenToRed = 1.9779984951 * long - 2.428592205 * middle + 0.4505937099 * short;
  const blueToYellow = 0.0259040371 * long + 0.7827717662 * middle - 0.808675766 * short;
  const degrees = (Math.atan2(blueToYellow, greenToRed) * 180) / Math.PI;
  return { strength: Math.hypot(greenToRed, blueToYellow), hue: (degrees + 360) % 360 };
}

export function isCavePaint(red: number, green: number, blue: number): boolean {
  const { strength, hue } = strengthAndHueOf(red, green, blue);
  if (hue > GREEN_STARTS_AT && hue < BLUE_ENDS_AT) {
    return strength <= STRONGEST_GREEN_OR_BLUE;
  }
  return strength <= (hue > YELLOW_ENDS_AT ? STRONGEST_BESIDE_RED_AND_YELLOW : STRONGEST_PAINT);
}
