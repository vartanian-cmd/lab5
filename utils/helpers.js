export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
