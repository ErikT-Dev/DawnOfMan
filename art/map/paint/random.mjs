const LARGEST = 4294967296;

export const sequenceFrom = (start) => {
  let state = start;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / LARGEST;
  };
};

export const createRandom = (seed) => {
  const next = sequenceFrom(Math.imul(seed ^ 0x9e3779b9, 1664525) >>> 0);
  for (let warmUp = 0; warmUp < 5; warmUp++) {
    next();
  }
  return {
    next,
    between: (low, high) => low + (high - low) * next(),
    pick: (list) => list[Math.floor(next() * list.length)],
    fork: () => createRandom(Math.floor(next() * LARGEST)),
  };
};
