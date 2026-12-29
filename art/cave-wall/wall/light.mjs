const LIGHT_HEIGHT = 330;

export const lightAt = (x, y, slope, { lights, relief, ambient, brightness }) => {
  const slopeX = slope.x * relief;
  const slopeY = slope.y * relief;
  const steepness = Math.hypot(slopeX, slopeY, 1);
  const total = lights.reduce((sum, light) => {
    const right = light.x - x;
    const down = light.y - y;
    const fading = 1 / (1 + (Math.hypot(right, down) / light.reach) ** 3.2);
    const distance = Math.hypot(right, down, LIGHT_HEIGHT);
    const facing = (LIGHT_HEIGHT - slopeX * right - slopeY * down) / (distance * steepness);
    const closeness = 1 + 0.25 * (LIGHT_HEIGHT / distance);
    return sum + light.strength * fading * Math.max(0, facing) ** 0.9 * closeness;
  }, 0);
  return ambient * 0.55 + total * brightness;
};
