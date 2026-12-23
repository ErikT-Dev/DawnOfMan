const CHANNEL_STARTS = [1, 3, 5] as const;
const CHANNEL_WEIGHTS = [0.2126, 0.7152, 0.0722] as const;
const HIGHEST_CHANNEL = 255;
const GLARE = 0.05;

function lightOfChannel(share: number): number {
  return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
}

function luminanceOf(hexColor: string): number {
  return CHANNEL_STARTS.reduce((sum, start, index) => {
    const channel = Number.parseInt(hexColor.slice(start, start + 2), 16);
    return sum + (CHANNEL_WEIGHTS[index] ?? 0) * lightOfChannel(channel / HIGHEST_CHANNEL);
  }, 0);
}

export function contrastBetween(hexColor: string, otherHexColor: string): number {
  const luminances = [luminanceOf(hexColor), luminanceOf(otherHexColor)];
  return (Math.max(...luminances) + GLARE) / (Math.min(...luminances) + GLARE);
}
