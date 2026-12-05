import { expect, it } from 'vitest';
import { validCollection } from '../shared/collection';
it('accepts three different objects', () => expect(validCollection([3, 1, 4])).toBe(true));
it('rejects duplicate or unknown exhibits', () => {
  expect(validCollection([0, 0, 2])).toBe(false);
  expect(validCollection([0, 1, 9])).toBe(false);
});
