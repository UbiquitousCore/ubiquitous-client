import { describe, expect, it } from 'vitest';

import { staleKeys } from '../src/renderer/sceneDiff';

describe('what the renderer takes down', () => {
  const tile = (name: string) => ({ name });

  it('takes down what the world no longer holds', () => {
    const a = tile('a');
    const built = new Map([
      ['0,0', { source: a }],
      ['1,0', { source: tile('b') }],
    ]);
    expect(staleKeys(built, new Map([['0,0', a]]), one => one.source)).toEqual(['1,0']);
  });

  it('takes down what the world now holds as something else under the same key', () => {
    // A world reset refilled before the renderer looked: same coordinates, a new tile.
    const built = new Map([['0,0', { source: tile('old') }]]);
    expect(staleKeys(built, new Map([['0,0', tile('new')]]), one => one.source)).toEqual(['0,0']);
  });

  it('keeps what is still the same', () => {
    const a = tile('a');
    expect(
      staleKeys(new Map([['0,0', { source: a }]]), new Map([['0,0', a]]), one => one.source),
    ).toEqual([]);
  });
});
