import { FIRST_NAMES, LAST_NAMES } from './constants';

export function generateUniqueNames(count) {
  const combinations = [];

  for (const first of FIRST_NAMES) {
    for (const last of LAST_NAMES) {
      combinations.push(`${first} ${last}`);
    }
  }

  const shuffled = [...combinations].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
