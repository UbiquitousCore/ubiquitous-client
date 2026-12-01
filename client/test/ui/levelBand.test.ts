import { describe, expect, it } from 'vitest';

import { levelBand } from '../../src/ui/levelBand';

describe('how hard a creature is, by its level against the player’s', () => {
  it('follows the bands at each edge', () => {
    const at = (difference: number) => levelBand(20 + difference, 20);
    expect(at(-6)).toBe('trivial');
    expect(at(-5)).toBe('easy');
    expect(at(-3)).toBe('easy');
    expect(at(-2)).toBe('even');
    expect(at(2)).toBe('even');
    expect(at(3)).toBe('hard');
    expect(at(4)).toBe('hard');
    expect(at(5)).toBe('deadly');
    expect(at(10)).toBe('deadly');
  });
});
