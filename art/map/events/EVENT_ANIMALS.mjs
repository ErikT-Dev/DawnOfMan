const DEER = { size: 0.76, rgb: [156, 84, 44] };
const BIRD = { size: 0.36, rgb: [196, 154, 62] };

export const EVENT_ANIMALS = {
  deer: { kind: "stag", ...DEER },
  "deer-grazing": { kind: "grazing-stag", ...DEER },
  fox: { kind: "fox", size: 0.62, rgb: [186, 84, 36] },
  rabbit: { kind: "rabbit", size: 0.62, rgb: [150, 124, 92] },
  badger: { kind: "badger", size: 0.62, rgb: [116, 112, 106] },
  bird: { kind: "bird", ...BIRD },
  "bird-flying": { kind: "flying-bird", ...BIRD },
};
