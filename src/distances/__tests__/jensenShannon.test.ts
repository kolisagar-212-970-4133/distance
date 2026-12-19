import { expect, test } from 'vitest';

import { distance } from '../../index.ts';

const v1 = [0.2, 0.4, 0.3, 0.1];
const v2 = [0.3, 0.2, 0.3, 0.2];

test('should be correct', () => {
  expect(distance.jensenShannon(v1, v2)).toBe(0.0305187339069818);
});

test('zero probability terms contribute zero', () => {
  expect(distance.jensenShannon([1, 0], [1, 0])).toBe(0);
  expect(distance.jensenShannon([1, 0], [0, 1])).toBeCloseTo(Math.LN2);
  expect(distance.jensenShannon([0, 1], [1, 0])).toBeCloseTo(Math.LN2);
});
