import type { NumberArray } from 'cheminfo-types';
/**
 *Returns the Jensen-Shannon distance between vectors a and b
 * @link [Jensen-Shannon algorithm](https://www.naun.org/main/NAUN/ijmmas/mmmas-49.pdf)
 * @param a - first vector
 * @param b - second vector
 */
export function jensenShannon(a: NumberArray, b: NumberArray): number {
  let p = 0;
  let q = 0;
  for (let i = 0; i < a.length; i++) {
    // A zero probability contributes zero, including when both bins are empty.
    if (a[i] !== 0) {
      p += a[i] * Math.log((2 * a[i]) / (a[i] + b[i]));
    }
    if (b[i] !== 0) {
      q += b[i] * Math.log((2 * b[i]) / (a[i] + b[i]));
    }
  }
  return (p + q) / 2;
}
